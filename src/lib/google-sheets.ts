// Googleスプレッドシート連携機能
import { getAllCheckIns } from './checkin';
import { getBeliefAnalysisResults, getBeliefEntries } from './belief';

// Google Apps Script Web App URL（後で設定）
const GOOGLE_APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL || '';

export interface SheetData {
  checkIns: any[];
  beliefAnalyses: any[];
  beliefEntries: any[];
}

// チェックインデータをスプレッドシート形式に変換
const formatCheckInsForSheets = (checkIns: any[]) => {
  return checkIns.map(checkIn => ({
    'Date': new Date(checkIn.date).toLocaleDateString('ja-JP'),
    'Productivity': checkIn.metrics.productivity,
    'Satisfaction': checkIn.metrics.satisfaction, 
    'Energy': checkIn.metrics.energy,
    'Stress': checkIn.metrics.stress,
    'Goals Planned': checkIn.goals.planned.join('; '),
    'Goals Completed': checkIn.goals.completed.join('; '),
    'Blockers': checkIn.goals.blockers.join('; '),
    'Notes': checkIn.notes || '',
    'Goal Achievement Rate': checkIn.goals.planned.length > 0 ? 
      Math.round((checkIn.goals.completed.length / checkIn.goals.planned.length) * 100) : 0
  }));
};

// 信念分析データをスプレッドシート形式に変換
const formatBeliefsForSheets = (analyses: any[]) => {
  return analyses.map(analysis => ({
    'Date': new Date(analysis.timestamp).toLocaleDateString('ja-JP'),
    'Score': analysis.overallAssessment?.score || 0,
    'Empowering Beliefs': analysis.identifiedBeliefs?.filter((b: any) => b.category === 'empowering').length || 0,
    'Limiting Beliefs': analysis.identifiedBeliefs?.filter((b: any) => b.category === 'limiting').length || 0,
    'Key Beliefs': analysis.identifiedBeliefs?.map((b: any) => b.belief).join('; ') || '',
    'Recommendations': analysis.recommendations?.join('; ') || ''
  }));
};

// 信念エントリーをスプレッドシート形式に変換
const formatEntriesForSheets = (entries: any[]) => {
  return entries.map(entry => ({
    'Date': new Date(entry.createdAt).toLocaleDateString('ja-JP'),
    'Title': entry.title,
    'Before Belief': entry.beforeBelief,
    'After Belief': entry.afterBelief,
    'Emotional Impact': entry.emotionalImpact,
    'Practice Frequency': entry.practiceFrequency,
    'Tags': entry.tags.join('; '),
    'Notes': entry.notes || ''
  }));
};

// データをGoogleスプレッドシートに送信
export const syncToGoogleSheets = async (): Promise<boolean> => {
  if (!GOOGLE_APPS_SCRIPT_URL) {
    throw new Error('Google Apps Script URL not configured');
  }

  try {
    const checkIns = getAllCheckIns();
    const analyses = getBeliefAnalysisResults();
    const entries = getBeliefEntries();

    const payload = {
      checkIns: formatCheckInsForSheets(checkIns),
      beliefAnalyses: formatBeliefsForSheets(analyses),
      beliefEntries: formatEntriesForSheets(entries),
      timestamp: new Date().toISOString()
    };

    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.success === true;
  } catch (error) {
    console.error('Failed to sync to Google Sheets:', error);
    throw error;
  }
};

// CSV形式でエクスポート（スプレッドシートで開ける）
export const exportToCSV = (dataType: 'checkIns' | 'beliefs' | 'entries' = 'checkIns') => {
  let data: any[] = [];
  let filename = '';

  switch (dataType) {
    case 'checkIns':
      data = formatCheckInsForSheets(getAllCheckIns());
      filename = 'checkins';
      break;
    case 'beliefs':
      data = formatBeliefsForSheets(getBeliefAnalysisResults());
      filename = 'belief_analyses';
      break;
    case 'entries':
      data = formatEntriesForSheets(getBeliefEntries());
      filename = 'belief_entries';
      break;
  }

  if (data.length === 0) {
    alert('エクスポートするデータがありません');
    return;
  }

  // CSVヘッダー
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        // カンマやクォートを含む値をエスケープ
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  // BOM付きUTF-8でダウンロード（Excelで正しく文字化けしない）
  const bom = '\uFEFF';
  const blob = new Blob([bom + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  
  URL.revokeObjectURL(url);
};

// 自動同期設定
export const setupAutoSync = (intervalMinutes: number = 60) => {
  const interval = intervalMinutes * 60 * 1000;
  
  return setInterval(async () => {
    try {
      await syncToGoogleSheets();
      console.log('Auto sync to Google Sheets completed');
    } catch (error) {
      console.error('Auto sync failed:', error);
    }
  }, interval);
};

// 同期状況を確認
export const getSyncStatus = () => {
  const lastSync = localStorage.getItem('last_sheets_sync');
  const checkInsCount = getAllCheckIns().length;
  const analysesCount = getBeliefAnalysisResults().length;
  const entriesCount = getBeliefEntries().length;
  
  return {
    lastSyncDate: lastSync ? new Date(lastSync) : null,
    dataCount: {
      checkIns: checkInsCount,
      analyses: analysesCount,
      entries: entriesCount,
      total: checkInsCount + analysesCount + entriesCount
    },
    needsSync: !lastSync || 
      (new Date().getTime() - new Date(lastSync).getTime()) > 24 * 60 * 60 * 1000 // 24時間以上
  };
};