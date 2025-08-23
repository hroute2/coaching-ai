'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { 
  Settings,
  Bot,
  Palette,
  Bell,
  Shield,
  Zap,
  MessageSquare,
  Brain,
  Target,
  Clock,
  Volume2,
  Eye,
  Save,
  RefreshCw,
  Info
} from 'lucide-react';
import { defaultCoachSettings } from '@/lib/coach';

export default function CoachSettingsPage() {
  const [settings, setSettings] = useState(defaultCoachSettings);
  const [activeTab, setActiveTab] = useState('personality');
  
  // Advanced settings
  const [advancedSettings, setAdvancedSettings] = useState({
    contextWindow: [5],
    responsiveness: [3],
    creativity: [3],
    proactivity: [2],
    followUpFrequency: 'moderate',
    languageComplexity: 'adaptive',
    emotionalIntelligence: true,
    memoryRetention: true,
    goalTracking: true,
    progressReminders: false,
    sessionSummaries: true,
    actionItemTracking: true
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleAdvancedSettingChange = (key: string, value: any) => {
    setAdvancedSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const personalityTypes = [
    {
      value: 'factual',
      label: '事実重視型',
      description: 'データと論理に基づいた客観的なアドバイスを提供します',
      icon: '📊',
      color: 'text-blue-600'
    },
    {
      value: 'empathetic',
      label: '共感型',
      description: '感情に寄り添い、心理的サポートを重視したコーチングを行います',
      icon: '❤️',
      color: 'text-red-600'
    },
    {
      value: 'challenging',
      label: 'チャレンジング型',
      description: '積極的に課題を提示し、成長を促進するアプローチを取ります',
      icon: '⚡',
      color: 'text-orange-600'
    },
    {
      value: 'collaborative',
      label: '協調型',
      description: '対話を通じて共に解決策を見つけるパートナーシップを築きます',
      icon: '🤝',
      color: 'text-green-600'
    }
  ];

  const toneOptions = [
    { value: 'formal', label: 'フォーマル', description: '敬語を使った丁寧な話し方' },
    { value: 'casual', label: 'カジュアル', description: '親しみやすく自然な話し方' },
    { value: 'professional', label: 'プロフェッショナル', description: 'ビジネスライクで効率的な話し方' }
  ];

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
            <Settings className="h-8 w-8 text-primary" />
            AIコーチング設定
          </h1>
          <p className="text-muted-foreground mt-2">
            あなたに最適なコーチング体験をカスタマイズしましょう
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            デフォルトに戻す
          </Button>
          <Button>
            <Save className="h-4 w-4 mr-2" />
            設定を保存
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="personality">AIペルソナ</TabsTrigger>
          <TabsTrigger value="communication">コミュニケーション</TabsTrigger>
          <TabsTrigger value="behavior">行動設定</TabsTrigger>
          <TabsTrigger value="notifications">通知</TabsTrigger>
          <TabsTrigger value="advanced">詳細設定</TabsTrigger>
        </TabsList>

        {/* Personality Tab */}
        <TabsContent value="personality" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5" />
                  AIペルソナリティ
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {personalityTypes.map((type) => (
                    <div
                      key={type.value}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        settings.personality === type.value
                          ? 'border-primary bg-primary/5'
                          : 'hover:border-muted-foreground/50'
                      }`}
                      onClick={() => handleSettingChange('personality', type.value)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{type.icon}</div>
                        <div className="flex-1">
                          <h4 className={`font-medium ${type.color}`}>{type.label}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {type.description}
                          </p>
                        </div>
                        {settings.personality === type.value && (
                          <Badge variant="default" className="text-xs">
                            選択中
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Communication Tab */}
        <TabsContent value="communication" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  コミュニケーションスタイル
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>話し方のトーン</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {toneOptions.map((tone) => (
                        <div
                          key={tone.value}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            settings.tone === tone.value
                              ? 'border-primary bg-primary/5'
                              : 'hover:bg-muted/50'
                          }`}
                          onClick={() => handleSettingChange('tone', tone.value)}
                        >
                          <div className="text-center space-y-1">
                            <div className="font-medium">{tone.label}</div>
                            <div className="text-xs text-muted-foreground">
                              {tone.description}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>回答の深度レベル: {settings.depthLevel}</Label>
                    <Slider
                      value={[settings.depthLevel]}
                      onValueChange={(value) => handleSettingChange('depthLevel', value[0])}
                      min={1}
                      max={5}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>簡潔</span>
                      <span>標準</span>
                      <span>詳細</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>引用・参照の頻度</Label>
                    <Select value={settings.citationMode} onValueChange={(value) => handleSettingChange('citationMode', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="always">常に表示</SelectItem>
                        <SelectItem value="when_relevant">関連がある時のみ</SelectItem>
                        <SelectItem value="minimal">最小限</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>提案の粒度</Label>
                    <Select value={settings.suggestionGranularity} onValueChange={(value) => handleSettingChange('suggestionGranularity', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">高頻度・詳細</SelectItem>
                        <SelectItem value="medium">中程度</SelectItem>
                        <SelectItem value="low">低頻度・要点のみ</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Behavior Tab */}
        <TabsContent value="behavior" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AIの行動設定
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>コンテキスト記憶範囲: {advancedSettings.contextWindow[0]} メッセージ</Label>
                    <Slider
                      value={advancedSettings.contextWindow}
                      onValueChange={(value) => handleAdvancedSettingChange('contextWindow', value)}
                      min={3}
                      max={20}
                      step={1}
                      className="w-full"
                    />
                    <p className="text-xs text-muted-foreground">
                      AIが参照する過去のメッセージ数
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>応答の迅速性: {advancedSettings.responsiveness[0]}</Label>
                    <Slider
                      value={advancedSettings.responsiveness}
                      onValueChange={(value) => handleAdvancedSettingChange('responsiveness', value)}
                      min={1}
                      max={5}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>じっくり考える</span>
                      <span>即座に反応</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>創造性レベル: {advancedSettings.creativity[0]}</Label>
                    <Slider
                      value={advancedSettings.creativity}
                      onValueChange={(value) => handleAdvancedSettingChange('creativity', value)}
                      min={1}
                      max={5}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>保守的</span>
                      <span>創造的</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>積極性: {advancedSettings.proactivity[0]}</Label>
                    <Slider
                      value={advancedSettings.proactivity}
                      onValueChange={(value) => handleAdvancedSettingChange('proactivity', value)}
                      min={1}
                      max={5}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>受動的</span>
                      <span>積極的</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  通知設定
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    key: 'progressReminders',
                    label: '進捗リマインダー',
                    description: 'セッションの進捗に関する定期的な通知'
                  },
                  {
                    key: 'sessionSummaries',
                    label: 'セッション要約',
                    description: 'コーチングセッション後の自動要約送信'
                  },
                  {
                    key: 'actionItemTracking',
                    label: 'アクション追跡',
                    description: '決定したアクションアイテムのフォローアップ'
                  },
                  {
                    key: 'goalTracking',
                    label: '目標追跡',
                    description: '設定した目標の進捗確認通知'
                  }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="font-medium">{item.label}</div>
                      <div className="text-sm text-muted-foreground">{item.description}</div>
                    </div>
                    <Switch
                      checked={advancedSettings[item.key as keyof typeof advancedSettings] as boolean}
                      onCheckedChange={(checked) => handleAdvancedSettingChange(item.key, checked)}
                    />
                  </div>
                ))}

                <div className="space-y-2">
                  <Label>フォローアップ頻度</Label>
                  <Select 
                    value={advancedSettings.followUpFrequency} 
                    onValueChange={(value) => handleAdvancedSettingChange('followUpFrequency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">高頻度（毎日）</SelectItem>
                      <SelectItem value="moderate">中程度（週2-3回）</SelectItem>
                      <SelectItem value="low">低頻度（週1回）</SelectItem>
                      <SelectItem value="disabled">無効</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Advanced Tab */}
        <TabsContent value="advanced" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  詳細設定
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>言語の複雑さ</Label>
                    <Select 
                      value={advancedSettings.languageComplexity} 
                      onValueChange={(value) => handleAdvancedSettingChange('languageComplexity', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="simple">簡単</SelectItem>
                        <SelectItem value="adaptive">適応的</SelectItem>
                        <SelectItem value="complex">複雑</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      使用する語彙や表現の複雑さを調整
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="font-medium">高度な機能</h4>
                    {[
                      {
                        key: 'emotionalIntelligence',
                        label: '感情認識',
                        description: 'メッセージの感情を分析し、適切に対応'
                      },
                      {
                        key: 'memoryRetention',
                        label: 'パーソナル記憶',
                        description: 'ユーザーの好みや過去の話題を記憶'
                      }
                    ].map((feature) => (
                      <div key={feature.key} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <div className="font-medium">{feature.label}</div>
                          <div className="text-sm text-muted-foreground">{feature.description}</div>
                        </div>
                        <Switch
                          checked={advancedSettings[feature.key as keyof typeof advancedSettings] as boolean}
                          onCheckedChange={(checked) => handleAdvancedSettingChange(feature.key, checked)}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="p-4 border rounded-lg bg-muted/20">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Info className="h-4 w-4" />
                      カスタムプロンプト
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      AIに特別な指示や制約を設定できます
                    </p>
                    <Textarea
                      placeholder="例：常に質問で返答する、具体例を多く使う、など..."
                      className="min-h-[100px]"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}