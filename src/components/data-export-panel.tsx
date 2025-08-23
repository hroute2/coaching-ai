'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Download, 
  Upload, 
  FileSpreadsheet, 
  RotateCw, 
  CheckCircle2,
  AlertCircle,
  Clock,
  Database
} from 'lucide-react';
import { 
  syncToGoogleSheets, 
  exportToCSV, 
  getSyncStatus
} from '@/lib/google-sheets';
import { downloadDataBackup as downloadJSON } from '@/lib/data-export';

export default function DataExportPanel() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState(getSyncStatus());
  const [lastSyncResult, setLastSyncResult] = useState<string | null>(null);

  const handleSyncToSheets = async () => {
    setIsSyncing(true);
    setLastSyncResult(null);

    try {
      const success = await syncToGoogleSheets();
      if (success) {
        setLastSyncResult('success');
        localStorage.setItem('last_sheets_sync', new Date().toISOString());
        setSyncStatus(getSyncStatus());
      } else {
        setLastSyncResult('error');
      }
    } catch (error) {
      console.error('Sync failed:', error);
      setLastSyncResult('error');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleExportCSV = (dataType: 'checkIns' | 'beliefs' | 'entries') => {
    exportToCSV(dataType);
  };

  return (
    <div className="space-y-6">
      {/* データ統計 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            データ統計
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="space-y-2">
              <div className="text-2xl font-bold text-blue-600">
                {syncStatus.dataCount.checkIns}
              </div>
              <div className="text-sm text-muted-foreground">チェックイン</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-green-600">
                {syncStatus.dataCount.analyses}
              </div>
              <div className="text-sm text-muted-foreground">信念分析</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-purple-600">
                {syncStatus.dataCount.entries}
              </div>
              <div className="text-sm text-muted-foreground">信念改善</div>
            </div>
          </div>
          
          {syncStatus.lastSyncDate && (
            <div className="mt-4 pt-4 border-t text-center">
              <div className="text-sm text-muted-foreground">
                最終同期: {syncStatus.lastSyncDate.toLocaleString('ja-JP')}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Googleスプレッドシート連携 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-green-600" />
            Googleスプレッドシート連携
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {syncStatus.needsSync ? (
                  <AlertCircle className="h-4 w-4 text-orange-500" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                )}
                <span className="text-sm">
                  {syncStatus.needsSync ? '同期が必要です' : '同期済み'}
                </span>
              </div>
              <Badge variant={syncStatus.needsSync ? 'destructive' : 'secondary'}>
                {syncStatus.dataCount.total}件のデータ
              </Badge>
            </div>
          </div>

          <Button 
            onClick={handleSyncToSheets}
            disabled={isSyncing}
            className="w-full"
            size="lg"
          >
            <RotateCw className={`mr-2 h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? '同期中...' : 'スプレッドシートに同期'}
          </Button>

          {lastSyncResult && (
            <div className={`p-3 rounded-lg text-sm ${
              lastSyncResult === 'success' 
                ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
                : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
            }`}>
              {lastSyncResult === 'success' 
                ? '✅ スプレッドシートに正常に同期されました'
                : '❌ 同期に失敗しました。設定を確認してください'}
            </div>
          )}

          <div className="text-xs text-muted-foreground space-y-1">
            <p>• 自動でチェックイン、信念分析、改善データを同期</p>
            <p>• スプレッドシートで高度な分析・グラフ作成が可能</p>
            <p>• データは自動でフォーマット・整理されます</p>
          </div>
        </CardContent>
      </Card>

      {/* CSV エクスポート */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            CSVエクスポート
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button
              variant="outline"
              onClick={() => handleExportCSV('checkIns')}
              className="h-12 flex flex-col items-center justify-center"
              disabled={syncStatus.dataCount.checkIns === 0}
            >
              <FileSpreadsheet className="h-4 w-4 mb-1" />
              <span className="text-xs">チェックイン</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleExportCSV('beliefs')}
              className="h-12 flex flex-col items-center justify-center"
              disabled={syncStatus.dataCount.analyses === 0}
            >
              <FileSpreadsheet className="h-4 w-4 mb-1" />
              <span className="text-xs">信念分析</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleExportCSV('entries')}
              className="h-12 flex flex-col items-center justify-center"
              disabled={syncStatus.dataCount.entries === 0}
            >
              <FileSpreadsheet className="h-4 w-4 mb-1" />
              <span className="text-xs">信念改善</span>
            </Button>
          </div>
          <div className="text-xs text-muted-foreground">
            Excel、Googleスプレッドシートで開けるCSV形式でダウンロード
          </div>
        </CardContent>
      </Card>

      {/* JSONバックアップ */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            バックアップ
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            onClick={downloadJSON}
            className="w-full"
            disabled={syncStatus.dataCount.total === 0}
          >
            <Download className="mr-2 h-4 w-4" />
            全データをJSONでバックアップ
          </Button>
          <div className="text-xs text-muted-foreground mt-2">
            復元機能付きの完全バックアップファイルをダウンロード
          </div>
        </CardContent>
      </Card>
    </div>
  );
}