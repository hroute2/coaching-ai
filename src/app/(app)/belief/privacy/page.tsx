'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Shield,
  Eye,
  EyeOff,
  Lock,
  Users,
  Download,
  Trash2,
  FileText,
  AlertTriangle,
  Check,
  Info,
  Settings,
  Share2,
  Database
} from 'lucide-react';

export default function BeliefPrivacyPage() {
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'private',
    beliefSharing: false,
    analyticsSharing: true,
    exportEnabled: true,
    searchableProfile: false,
    dataRetention: '1year',
    anonymousInsights: true,
    thirdPartyIntegration: false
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
    // Simulate export process
    setTimeout(() => {
      setExportRequested(false);
    }, 3000);
  };

  const privacyOptions = [
    {
      title: 'プロフィールの公開設定',
      description: 'あなたの信念プロフィールを他のユーザーが見ることができる範囲を設定します',
      key: 'profileVisibility',
      type: 'select',
      options: [
        { value: 'private', label: '非公開 - 自分のみ' },
        { value: 'team', label: 'チームメンバーのみ' },
        { value: 'organization', label: '組織内のみ' },
        { value: 'public', label: '公開 - 全ユーザー' }
      ],
      icon: Eye,
      risk: 'medium'
    },
    {
      title: '信念データの共有',
      description: 'あなたの信念エントリーを匿名化した形で研究や改善に活用することを許可します',
      key: 'beliefSharing',
      type: 'toggle',
      icon: Share2,
      risk: 'low'
    },
    {
      title: '使用状況分析',
      description: 'アプリの使用パターンを分析し、より良いユーザー体験の提供に活用します',
      key: 'analyticsSharing',
      type: 'toggle',
      icon: Database,
      risk: 'low'
    },
    {
      title: 'データエクスポート機能',
      description: 'あなたのデータをエクスポートする機能を有効にします',
      key: 'exportEnabled',
      type: 'toggle',
      icon: Download,
      risk: 'low'
    },
    {
      title: '検索可能プロフィール',
      description: '他のユーザーがあなたのプロフィールを検索できるようにします',
      key: 'searchableProfile',
      type: 'toggle',
      icon: Users,
      risk: 'medium'
    },
    {
      title: 'データ保持期間',
      description: 'データをシステムに保持する期間を設定します',
      key: 'dataRetention',
      type: 'select',
      options: [
        { value: '6months', label: '6ヶ月' },
        { value: '1year', label: '1年' },
        { value: '2years', label: '2年' },
        { value: 'indefinite', label: '無期限' }
      ],
      icon: FileText,
      risk: 'medium'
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
            プライバシー設定
          </h1>
          <p className="text-muted-foreground mt-2">
            信念データのプライバシーとセキュリティを管理します
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="flex items-center gap-2">
            <Lock className="h-3 w-3" />
            保護されています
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
              プライバシーの概要
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-medium">データ暗号化</h4>
                <p className="text-sm text-muted-foreground">
                  すべての信念データは暗号化されて保存されます
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-medium">アクセス制御</h4>
                <p className="text-sm text-muted-foreground">
                  あなたが許可した人のみがデータにアクセスできます
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="font-medium">透明性</h4>
                <p className="text-sm text-muted-foreground">
                  データの使用目的と処理方法を明示します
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
            {/* Data Export */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">データのエクスポート</h4>
                  <p className="text-sm text-muted-foreground">
                    あなたの信念データをJSON形式でダウンロードします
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

            {/* Data Deletion */}
            <div className="space-y-4 pt-6 border-t">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-destructive">データの完全削除</h4>
                    <p className="text-sm text-muted-foreground">
                      すべての信念データを完全に削除します。この操作は取り消せません。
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
                        <li>すべての信念エントリー</li>
                        <li>診断結果とトレンドデータ</li>
                        <li>プロフィール情報</li>
                        <li>使用履歴とログ</li>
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
              プライバシーポリシー
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="prose prose-sm max-w-none">
              <h4 className="font-medium">データ収集について</h4>
              <p className="text-sm text-muted-foreground">
                私たちは、サービス改善のために最小限のデータのみを収集します。収集されるデータには以下が含まれます：
              </p>
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                <li>あなたが入力した信念エントリーとその関連データ</li>
                <li>診断結果とトレンド分析のデータ</li>
                <li>アプリの使用パターン（匿名化）</li>
                <li>技術的なログ情報（エラー対応のため）</li>
              </ul>

              <h4 className="font-medium mt-4">データの使用目的</h4>
              <p className="text-sm text-muted-foreground">
                収集されたデータは以下の目的でのみ使用されます：
              </p>
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                <li>パーソナライズされた信念分析とインサイトの提供</li>
                <li>サービスの改善と新機能の開発</li>
                <li>技術的問題の診断と解決</li>
                <li>匿名化された統計データの作成（あなたの同意がある場合のみ）</li>
              </ul>

              <h4 className="font-medium mt-4">データの保護</h4>
              <p className="text-sm text-muted-foreground">
                すべてのデータは業界標準の暗号化技術により保護されています。また、定期的なセキュリティ監査を実施し、不正アクセスを防止しています。
              </p>
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <Button variant="outline" className="flex-1">
                完全なプライバシーポリシーを読む
              </Button>
              <Button variant="outline" className="flex-1">
                利用規約を確認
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