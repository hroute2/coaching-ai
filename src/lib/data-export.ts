// データエクスポート・インポート機能
import { getAllCheckIns } from './checkin';
import { getBeliefAnalysisResults, getBeliefEntries } from './belief';

export interface ExportData {
  version: string;
  exportDate: string;
  data: {
    checkIns: any[];
    beliefAnalyses: any[];
    beliefEntries: any[];
  };
}

// 全データをエクスポート
export const exportAllData = (): ExportData => {
  return {
    version: '1.0.0',
    exportDate: new Date().toISOString(),
    data: {
      checkIns: getAllCheckIns(),
      beliefAnalyses: getBeliefAnalysisResults(),
      beliefEntries: getBeliefEntries()
    }
  };
};

// JSONファイルとしてダウンロード
export const downloadDataBackup = () => {
  const data = exportAllData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `coaching_ai_backup_${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  
  URL.revokeObjectURL(url);
};

// バックアップファイルからデータを復元
export const importDataFromBackup = (file: File): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importData: ExportData = JSON.parse(content);
        
        // データ検証
        if (!importData.version || !importData.data) {
          throw new Error('Invalid backup file format');
        }
        
        // LocalStorageに復元
        if (importData.data.checkIns) {
          localStorage.setItem('coaching_ai_checkins', JSON.stringify(importData.data.checkIns));
        }
        if (importData.data.beliefAnalyses) {
          localStorage.setItem('coaching_ai_belief_analyses', JSON.stringify(importData.data.beliefAnalyses));
        }
        if (importData.data.beliefEntries) {
          localStorage.setItem('coaching_ai_belief_entries', JSON.stringify(importData.data.beliefEntries));
        }
        
        resolve(true);
      } catch (error) {
        console.error('Import failed:', error);
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('File reading failed'));
    reader.readAsText(file);
  });
};

// データ統計を取得
export const getDataStatistics = () => {
  const checkIns = getAllCheckIns();
  const analyses = getBeliefAnalysisResults();
  const entries = getBeliefEntries();
  
  return {
    checkIns: {
      count: checkIns.length,
      dateRange: checkIns.length > 0 ? {
        first: checkIns[checkIns.length - 1]?.date,
        last: checkIns[0]?.date
      } : null
    },
    beliefAnalyses: {
      count: analyses.length,
      dateRange: analyses.length > 0 ? {
        first: analyses[analyses.length - 1]?.timestamp,
        last: analyses[0]?.timestamp
      } : null
    },
    beliefEntries: {
      count: entries.length,
      dateRange: entries.length > 0 ? {
        first: entries[entries.length - 1]?.createdAt,
        last: entries[0]?.createdAt
      } : null
    }
  };
};