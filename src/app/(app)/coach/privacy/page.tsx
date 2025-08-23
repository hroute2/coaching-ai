'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Shield,
  Lock,
  Eye,
  EyeOff,
  MessageSquare,
  Download,
  Trash2,
  FileText,
  Users,
  Database,
  AlertTriangle,
  Check,
  Info,
  Settings,
  Share2,
  Clock
} from 'lucide-react';

export default function CoachPrivacyPage() {
  const [privacySettings, setPrivacySettings] = useState({
    conversationRetention: '1year',
    dataSharing: false,
    analyticsCollection: true,
    conversationBackup: true,
    thirdPartyIntegration: false,
    anonymousInsights: true,
    conversationVisibility: 'private',
    aiTrainingData: false,
    exportEnabled: true,
    autoDelete: false,
    deleteAfterDays: 365
  });

  const [exportRequested, setExportRequested] = useState(false);
  const [deleteRequested, setDeleteRequested] = useState(false);

  const handleSettingChange = (key: string, value: any) => {
    setPrivacySettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleExportRequest = () => {
    setExportRequested(true);
    setTimeout(() => {
      setExportRequested(false);
    }, 3000);
  };

  const privacyOptions = [
    {
      title: '会話データの保持期間',
      description: 'チャット履歴をシステムに保持する期間を設定します',
      key: 'conversationRetention',
      type: 'select',
      options: [
        { value: '1month', label: '1ヶ月' },
        { value: '3months', label: '3ヶ月' },
        { value: '6months', label: '6ヶ月' },
        { value: '1year', label: '1年' },
        { value: 'indefinite', label: '無期限' }
      ],
      icon: Clock,
      risk: 'medium'
    },
    {
      title: '会話の公開範囲',
      description: 'あなたの会話内容を他のユーザーが閲覧できる範囲を設定します',
      key: 'conversationVisibility',
      type: 'select',
      options: [
        { value: 'private', label: '非公開 - 自分のみ' },
        { value: 'team', label: 'チームメンバーのみ' },
        { value: 'organization', label: '組織内のみ' },
        { value: 'anonymous', label: '匿名で研究目的のみ' }
      ],
      icon: Eye,
      risk: 'high'
    },
    {
      title: 'データ共有の許可',
      description: 'サービス改善のために匿名化されたデータの使用を許可します',
      key: 'dataSharing',
      type: 'toggle',
      icon: Share2,
      risk: 'low'
    },
    {
      title: '使用状況分析',
      description: 'アプリの使用パターンを分析し、ユーザー体験の向上に活用します',
      key: 'analyticsCollection',
      type: 'toggle',
      icon: Database,
      risk: 'low'
    },
    {
      title: 'AI学習データへの提供',
      description: 'あなたの会話データをAIモデルの改善に使用することを許可します',
      key: 'aiTrainingData',
      type: 'toggle',
      icon: MessageSquare,
      risk: 'medium'
    },
    {
      title: '会話の自動バックアップ',
      description: 'データ損失を防ぐため、会話を自動的にバックアップします',
      key: 'conversationBackup',
      type: 'toggle',
      icon: FileText,
      risk: 'low'
    },
    {
      title: '外部サービス連携',
      description: '他のアプリケーションとの統合機能を有効にします',
      key: 'thirdPartyIntegration',
      type: 'toggle',
      icon: Users,
      risk: 'high'
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-orange-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'high': return <Badge variant="destructive" className="text-xs">高リスク</Badge>;
      case 'medium': return <Badge variant="secondary" className="text-xs">中リスク</Badge>;
      case 'low': return <Badge variant="outline" className="text-xs">低リスク</Badge>;
      default: return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            コーチングプライバシー
          </h1>
          <p className="text-muted-foreground mt-2">
            会話データのプライバシーとセキュリティを管理します
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="flex items-center gap-2">
            <Lock className="h-3 w-3" />
            暗号化済み
          </Badge>
        </div>
      </motion.div>

      {/* Privacy Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              プライバシー保護の仕組み
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Lock className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-medium">エンドツーエンド暗号化</h4>
                <p className="text-sm text-muted-foreground">
                  会話内容は送信から保存まで完全に暗号化
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Eye className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-medium">アクセス制御</h4>
                <p className="text-sm text-muted-foreground">
                  あなたが許可した範囲でのみデータにアクセス
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <h4 className="font-medium">自動削除</h4>
                <p className="text-sm text-muted-foreground">
                  指定期間後にデータを自動的に削除
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="font-medium">監査ログ</h4>
                <p className="text-sm text-muted-foreground">
                  すべてのアクセスを記録・追跡
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Privacy Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              詳細プライバシー設定
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {privacyOptions.map((option, index) => (
              <div key={option.key} className="flex items-start gap-4 p-4 border rounded-lg">
                <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center">
                  <option.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{option.title}</h4>
                    <div className="flex items-center gap-2">
                      {getRiskBadge(option.risk)}
                      {option.type === 'toggle' && (
                        <Switch
                          checked={privacySettings[option.key as keyof typeof privacySettings] as boolean}
                          onCheckedChange={(checked) => handleSettingChange(option.key, checked)}
                        />
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {option.description}
                  </p>
                  {option.type === 'select' && (
                    <Select 
                      value={privacySettings[option.key as keyof typeof privacySettings] as string}
                      onValueChange={(value) => handleSettingChange(option.key, value)}
                    >
                      <SelectTrigger className="w-full max-w-md">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {option.options?.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Data Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              データ管理
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Current Data Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/20 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">45</div>
                <div className="text-sm text-muted-foreground">会話スレッド</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">1,247</div>
                <div className="text-sm text-muted-foreground">総メッセージ数</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">15.3MB</div>
                <div className="text-sm text-muted-foreground">ストレージ使用量</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">127</div>
                <div className="text-sm text-muted-foreground">活動日数</div>
              </div>
            </div>

            {/* Data Export */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">会話データのエクスポート</h4>
                  <p className="text-sm text-muted-foreground">
                    すべての会話履歴をJSON形式でダウンロードします
                  </p>
                </div>
                <Button 
                  onClick={handleExportRequest}
                  disabled={exportRequested || !privacySettings.exportEnabled}
                  variant="outline"
                >
                  {exportRequested ? (
                    <>処理中...</>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      エクスポート
                    </>
                  )}
                </Button>
              </div>
              {exportRequested && (
                <Alert>
                  <Check className="h-4 w-4" />
                  <AlertDescription>
                    データのエクスポートを開始しました。完了次第、ダウンロードリンクをメールでお送りします。
                  </AlertDescription>
                </Alert>
              )}
            </div>

            {/* Auto Delete Settings */}
            <div className="space-y-4 pt-6 border-t">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">自動削除設定</h4>
                  <p className="text-sm text-muted-foreground">
                    古い会話データを自動的に削除する機能
                  </p>
                </div>
                <Switch
                  checked={privacySettings.autoDelete}
                  onCheckedChange={(checked) => handleSettingChange('autoDelete', checked)}
                />
              </div>
              {privacySettings.autoDelete && (
                <div className="ml-4 space-y-2">
                  <Label>削除までの日数</Label>
                  <Select 
                    value={privacySettings.deleteAfterDays.toString()}
                    onValueChange={(value) => handleSettingChange('deleteAfterDays', parseInt(value))}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30日</SelectItem>
                      <SelectItem value="90">90日</SelectItem>
                      <SelectItem value="180">180日</SelectItem>
                      <SelectItem value="365">365日</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {/* Manual Delete */}
            <div className="space-y-4 pt-6 border-t">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-destructive">すべてのデータを削除</h4>
                    <p className="text-sm text-muted-foreground">
                      すべての会話履歴とコーチングデータを完全に削除します。この操作は取り消せません。
                    </p>
                  </div>
                  <Button 
                    onClick={() => setDeleteRequested(true)}
                    variant="destructive"
                    disabled={deleteRequested}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    削除
                  </Button>
                </div>
                
                {deleteRequested && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription className="space-y-3">
                      <p>この操作により以下のデータが完全に削除されます：</p>
                      <ul className="list-disc list-inside text-sm space-y-1">
                        <li>すべての会話スレッドとメッセージ</li>
                        <li>AIコーチング設定とプリファレンス</li>
                        <li>使用統計とパフォーマンスデータ</li>
                        <li>保存されたテンプレートと提案履歴</li>
                      </ul>
                      <div className="flex gap-2">
                        <Button size="sm" variant="destructive">
                          完全削除を実行
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setDeleteRequested(false)}
                        >
                          キャンセル
                        </Button>
                      </div>
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Privacy Policy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              AIコーチングプライバシーポリシー
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="prose prose-sm max-w-none">
              <h4 className="font-medium">会話データの取り扱いについて</h4>
              <p className="text-sm text-muted-foreground">
                AIコーチング機能では、以下の原則に基づいてデータを取り扱います：
              </p>
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                <li>すべての会話は送信時点でエンドツーエンド暗号化されます</li>
                <li>AIモデルの学習には、明示的な同意がある場合のみ使用されます</li>
                <li>会話内容は指定された保持期間を超えて保存されません</li>
                <li>第三者との共有は、法的要請がある場合を除き一切行いません</li>
              </ul>

              <h4 className="font-medium mt-4">AIの学習と改善について</h4>
              <p className="text-sm text-muted-foreground">
                コーチング体験の向上のため、以下の方法でデータを活用する場合があります：
              </p>
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                <li>匿名化された会話パターンの分析</li>
                <li>効果的なコーチング手法の特定</li>
                <li>応答品質の向上</li>
                <li>新機能の開発とテスト</li>
              </ul>

              <h4 className="font-medium mt-4">セキュリティ対策</h4>
              <p className="text-sm text-muted-foreground">
                最高水準のセキュリティ対策により、お客様のデータを保護しています：
              </p>
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                <li>ISO 27001認証を取得したデータセンターでの保管</li>
                <li>定期的なペネトレーションテストの実施</li>
                <li>アクセスログの完全な記録と監視</li>
                <li>データ漏洩検知システムの運用</li>
              </ul>
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <Button variant="outline" className="flex-1">
                完全なプライバシーポリシー
              </Button>
              <Button variant="outline" className="flex-1">
                セキュリティ白書
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex justify-end"
      >
        <Button>
          <Check className="mr-2 h-4 w-4" />
          設定を保存
        </Button>
      </motion.div>
    </div>
  );
}