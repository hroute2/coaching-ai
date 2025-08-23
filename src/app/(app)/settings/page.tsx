'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Slider } from '@/components/ui/slider';
import { 
  Settings,
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Database,
  Smartphone,
  Save,
  RefreshCw,
  Trash2,
  Eye,
  EyeOff,
  Camera,
  Mail,
  Lock,
  Zap,
  Clock,
  Users,
  Target
} from 'lucide-react';
import { useUIStore } from '@/store/ui';
import DataExportPanel from '@/components/data-export-panel';

export default function SettingsPage() {
  const { theme, setTheme } = useUIStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  
  // Profile settings
  const [profile, setProfile] = useState({
    name: '石井 博将',
    email: 'ishii@example.com',
    role: '個人ユーザー',
    department: '個人開発',
    bio: '個人の生産性向上と目標達成に向けてAIコーチングを活用しています。',
    location: '東京',
    timezone: 'Asia/Tokyo'
  });

  // Long-term goals
  const [longTermGoals, setLongTermGoals] = useState({
    yearlyGoals: [
      '個人の生産性を前年比で30%向上させる',
      '新しいスキルを5つ以上習得する',
      '健康的なワークライフバランスを確立する'
    ],
    quarterlyGoals: [
      'AIコーチングを活用した日次ルーティンを確立',
      '個人プロジェクトを進めて成果を出す'
    ],
    values: [
      '継続的な学習と成長',
      '効率的で意味のある作業',
      'バランスの取れた生活'
    ]
  });

  // Notification settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyReports: true,
    goalReminders: true,
    teamUpdates: false,
    aiSuggestions: true,
    checkinReminders: true,
    reviewReminders: false
  });

  // Privacy settings
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'team',
    dataSharing: false,
    analyticsTracking: true,
    performanceVisibility: 'manager',
    goalVisibility: 'public'
  });

  // AI & Coaching settings
  const [aiSettings, setAiSettings] = useState({
    personality: 'collaborative',
    tone: 'professional',
    depthLevel: [3],
    citationMode: 'when_relevant',
    suggestionFrequency: 'medium',
    autoSuggestions: true,
    contextAwareness: true
  });

  const handleSaveProfile = () => {
    // Save profile logic
    console.log('Profile saved:', profile);
  };

  const handleSaveLongTermGoals = () => {
    // Save long-term goals logic
    console.log('Long-term goals saved:', longTermGoals);
  };

  const handleSaveNotifications = () => {
    // Save notifications logic
    console.log('Notifications saved:', notifications);
  };

  const handleResetSettings = () => {
    // Reset to defaults logic
    console.log('Settings reset to defaults');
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
          <h1 className="text-3xl font-bold tracking-tight">設定</h1>
          <p className="text-muted-foreground mt-2">
            アカウントとアプリケーションの設定を管理できます
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={handleResetSettings}>
            <RefreshCw className="h-4 w-4 mr-2" />
            リセット
          </Button>
          <Button>
            <Save className="h-4 w-4 mr-2" />
            変更を保存
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="profile">プロフィール</TabsTrigger>
          <TabsTrigger value="data">データ</TabsTrigger>
          <TabsTrigger value="notifications">通知</TabsTrigger>
          <TabsTrigger value="privacy">プライバシー</TabsTrigger>
          <TabsTrigger value="appearance">外観</TabsTrigger>
          <TabsTrigger value="ai">AI設定</TabsTrigger>
          <TabsTrigger value="advanced">詳細設定</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      基本情報
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">名前</Label>
                        <Input
                          id="name"
                          value={profile.name}
                          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">メールアドレス</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role">役職</Label>
                        <Input
                          id="role"
                          value={profile.role}
                          onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="department">部署</Label>
                        <Input
                          id="department"
                          value={profile.department}
                          onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">自己紹介</Label>
                      <Textarea
                        id="bio"
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        placeholder="あなたの役割や興味について簡単に説明してください..."
                        className="min-h-[100px]"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="location">所在地</Label>
                        <Select value={profile.location} onValueChange={(value) => setProfile({ ...profile, location: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="東京">東京</SelectItem>
                            <SelectItem value="大阪">大阪</SelectItem>
                            <SelectItem value="名古屋">名古屋</SelectItem>
                            <SelectItem value="リモート">リモート</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="timezone">タイムゾーン</Label>
                        <Select value={profile.timezone} onValueChange={(value) => setProfile({ ...profile, timezone: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Asia/Tokyo">Asia/Tokyo (JST)</SelectItem>
                            <SelectItem value="UTC">UTC</SelectItem>
                            <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Long-term Goals */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      長期目標・価値観
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      年間目標、四半期目標、大切にする価値観を設定してください。
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-base font-medium">年間目標</Label>
                        {longTermGoals.yearlyGoals.map((goal, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Input
                              value={goal}
                              onChange={(e) => {
                                const newGoals = [...longTermGoals.yearlyGoals];
                                newGoals[index] = e.target.value;
                                setLongTermGoals({ ...longTermGoals, yearlyGoals: newGoals });
                              }}
                              placeholder={`年間目標 ${index + 1}`}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const newGoals = longTermGoals.yearlyGoals.filter((_, i) => i !== index);
                                setLongTermGoals({ ...longTermGoals, yearlyGoals: newGoals });
                              }}
                            >
                              削除
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          onClick={() => {
                            setLongTermGoals({
                              ...longTermGoals,
                              yearlyGoals: [...longTermGoals.yearlyGoals, '']
                            });
                          }}
                        >
                          + 年間目標を追加
                        </Button>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-base font-medium">四半期目標</Label>
                        {longTermGoals.quarterlyGoals.map((goal, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Input
                              value={goal}
                              onChange={(e) => {
                                const newGoals = [...longTermGoals.quarterlyGoals];
                                newGoals[index] = e.target.value;
                                setLongTermGoals({ ...longTermGoals, quarterlyGoals: newGoals });
                              }}
                              placeholder={`四半期目標 ${index + 1}`}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const newGoals = longTermGoals.quarterlyGoals.filter((_, i) => i !== index);
                                setLongTermGoals({ ...longTermGoals, quarterlyGoals: newGoals });
                              }}
                            >
                              削除
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          onClick={() => {
                            setLongTermGoals({
                              ...longTermGoals,
                              quarterlyGoals: [...longTermGoals.quarterlyGoals, '']
                            });
                          }}
                        >
                          + 四半期目標を追加
                        </Button>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-base font-medium">大切にする価値観</Label>
                        {longTermGoals.values.map((value, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Input
                              value={value}
                              onChange={(e) => {
                                const newValues = [...longTermGoals.values];
                                newValues[index] = e.target.value;
                                setLongTermGoals({ ...longTermGoals, values: newValues });
                              }}
                              placeholder={`価値観 ${index + 1}`}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const newValues = longTermGoals.values.filter((_, i) => i !== index);
                                setLongTermGoals({ ...longTermGoals, values: newValues });
                              }}
                            >
                              削除
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          onClick={() => {
                            setLongTermGoals({
                              ...longTermGoals,
                              values: [...longTermGoals.values, '']
                            });
                          }}
                        >
                          + 価値観を追加
                        </Button>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button onClick={handleSaveLongTermGoals} className="w-full md:w-auto">
                        長期目標を保存
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Security */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="h-5 w-5" />
                      セキュリティ
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">現在のパスワード</Label>
                      <div className="relative">
                        <Input
                          id="current-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="現在のパスワードを入力"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 -translate-y-1/2"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="new-password">新しいパスワード</Label>
                        <Input
                          id="new-password"
                          type="password"
                          placeholder="新しいパスワード"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password">パスワード確認</Label>
                        <Input
                          id="confirm-password"
                          type="password"
                          placeholder="パスワードを再入力"
                        />
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      パスワードを変更
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Profile Picture */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">プロフィール画像</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-center">
                      <div className="relative">
                        <Avatar className="h-24 w-24">
                          <AvatarFallback className="text-2xl">
                            {profile.name.split(' ')[0][0]}{profile.name.split(' ')[1]?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <Button
                          size="sm"
                          className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0"
                        >
                          <Camera className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="text-center space-y-2">
                      <Button variant="outline" className="w-full">
                        画像をアップロード
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full text-destructive">
                        画像を削除
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Account Actions */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">アカウント操作</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="mr-2 h-4 w-4" />
                      データをエクスポート
                    </Button>
                    <Button variant="outline" className="w-full justify-start text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      アカウントを削除
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </TabsContent>

        {/* Data Tab */}
        <TabsContent value="data" className="space-y-6">
          <DataExportPanel />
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
                  { key: 'emailNotifications', label: 'メール通知', description: '重要な更新をメールで受け取る' },
                  { key: 'pushNotifications', label: 'プッシュ通知', description: 'ブラウザでの即座な通知' },
                  { key: 'weeklyReports', label: '週次レポート', description: '毎週のパフォーマンスサマリー' },
                  { key: 'goalReminders', label: '目標リマインダー', description: '目標期限の事前通知' },
                  { key: 'teamUpdates', label: 'チーム更新', description: 'チームメンバーの活動通知' },
                  { key: 'aiSuggestions', label: 'AI提案', description: 'パーソナライズされた改善提案' },
                  { key: 'checkinReminders', label: 'チェックインリマインダー', description: '定期チェックインの通知' },
                  { key: 'reviewReminders', label: '振り返りリマインダー', description: '振り返り実施の通知' }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="space-y-1">
                      <div className="font-medium">{item.label}</div>
                      <div className="text-sm text-muted-foreground">{item.description}</div>
                    </div>
                    <Switch
                      checked={notifications[item.key as keyof typeof notifications]}
                      onCheckedChange={(checked) => 
                        setNotifications({ ...notifications, [item.key]: checked })
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Privacy Tab */}
        <TabsContent value="privacy" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  プライバシー設定
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>プロフィール公開範囲</Label>
                    <Select value={privacy.profileVisibility} onValueChange={(value) => setPrivacy({ ...privacy, profileVisibility: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">全員</SelectItem>
                        <SelectItem value="team">チームのみ</SelectItem>
                        <SelectItem value="manager">マネージャーのみ</SelectItem>
                        <SelectItem value="private">非公開</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>パフォーマンス公開範囲</Label>
                    <Select value={privacy.performanceVisibility} onValueChange={(value) => setPrivacy({ ...privacy, performanceVisibility: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">全員</SelectItem>
                        <SelectItem value="team">チームのみ</SelectItem>
                        <SelectItem value="manager">マネージャーのみ</SelectItem>
                        <SelectItem value="private">非公開</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>目標公開範囲</Label>
                    <Select value={privacy.goalVisibility} onValueChange={(value) => setPrivacy({ ...privacy, goalVisibility: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">全員</SelectItem>
                        <SelectItem value="team">チームのみ</SelectItem>
                        <SelectItem value="manager">マネージャーのみ</SelectItem>
                        <SelectItem value="private">非公開</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="font-medium">データ共有</div>
                      <div className="text-sm text-muted-foreground">
                        匿名化されたデータを製品改善に活用
                      </div>
                    </div>
                    <Switch
                      checked={privacy.dataSharing}
                      onCheckedChange={(checked) => setPrivacy({ ...privacy, dataSharing: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="font-medium">分析トラッキング</div>
                      <div className="text-sm text-muted-foreground">
                        使用状況の分析とパフォーマンス向上
                      </div>
                    </div>
                    <Switch
                      checked={privacy.analyticsTracking}
                      onCheckedChange={(checked) => setPrivacy({ ...privacy, analyticsTracking: checked })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  外観設定
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>テーマ</Label>
                    <div className="grid grid-cols-3 gap-4">
                      {['light', 'dark', 'system'].map((themeOption) => (
                        <div
                          key={themeOption}
                          className={`p-4 border rounded-lg cursor-pointer transition-all ${
                            theme === themeOption ? 'border-primary bg-primary/5' : 'hover:border-muted-foreground'
                          }`}
                          onClick={() => setTheme(themeOption as any)}
                        >
                          <div className="text-center space-y-2">
                            <div className="w-full h-12 rounded border bg-gradient-to-br from-muted to-muted-foreground/20" />
                            <div className="text-sm font-medium">
                              {themeOption === 'light' ? 'ライト' : 
                               themeOption === 'dark' ? 'ダーク' : 'システム'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>言語</Label>
                    <Select defaultValue="ja">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ja">日本語</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="ko">한국어</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>日付形式</Label>
                    <Select defaultValue="ja-JP">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ja-JP">2024年1月15日</SelectItem>
                        <SelectItem value="en-US">January 15, 2024</SelectItem>
                        <SelectItem value="iso">2024-01-15</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* AI Settings Tab */}
        <TabsContent value="ai" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  AI・コーチング設定
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>AIパーソナリティ</Label>
                    <Select value={aiSettings.personality} onValueChange={(value) => setAiSettings({ ...aiSettings, personality: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="factual">事実重視</SelectItem>
                        <SelectItem value="empathetic">共感的</SelectItem>
                        <SelectItem value="challenging">チャレンジング</SelectItem>
                        <SelectItem value="collaborative">協調的</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>コミュニケーション トーン</Label>
                    <Select value={aiSettings.tone} onValueChange={(value) => setAiSettings({ ...aiSettings, tone: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="formal">フォーマル</SelectItem>
                        <SelectItem value="casual">カジュアル</SelectItem>
                        <SelectItem value="professional">プロフェッショナル</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>分析の深度レベル: {aiSettings.depthLevel[0]}</Label>
                    <Slider
                      value={aiSettings.depthLevel}
                      onValueChange={(value) => setAiSettings({ ...aiSettings, depthLevel: value })}
                      min={1}
                      max={5}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>簡潔</span>
                      <span>詳細</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>提案頻度</Label>
                    <Select value={aiSettings.suggestionFrequency} onValueChange={(value) => setAiSettings({ ...aiSettings, suggestionFrequency: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">高頻度</SelectItem>
                        <SelectItem value="medium">中頻度</SelectItem>
                        <SelectItem value="low">低頻度</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="font-medium">自動提案</div>
                      <div className="text-sm text-muted-foreground">
                        AIが自動的に改善提案を行う
                      </div>
                    </div>
                    <Switch
                      checked={aiSettings.autoSuggestions}
                      onCheckedChange={(checked) => setAiSettings({ ...aiSettings, autoSuggestions: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="font-medium">コンテキスト認識</div>
                      <div className="text-sm text-muted-foreground">
                        過去の履歴を考慮した提案
                      </div>
                    </div>
                    <Switch
                      checked={aiSettings.contextAwareness}
                      onCheckedChange={(checked) => setAiSettings({ ...aiSettings, contextAwareness: checked })}
                    />
                  </div>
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
                  <Database className="h-5 w-5" />
                  詳細設定
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg bg-muted/20">
                    <h4 className="font-medium mb-2">データ管理</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <Database className="mr-2 h-4 w-4" />
                        データをバックアップ
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        キャッシュをクリア
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg bg-muted/20">
                    <h4 className="font-medium mb-2">実験的機能</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="text-sm font-medium">ベータ機能</div>
                          <div className="text-xs text-muted-foreground">
                            新機能の早期アクセス
                          </div>
                        </div>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="text-sm font-medium">開発者モード</div>
                          <div className="text-xs text-muted-foreground">
                            詳細ログとデバッグ情報
                          </div>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border border-destructive/20 rounded-lg bg-destructive/5">
                    <h4 className="font-medium mb-2 text-destructive">危険な操作</h4>
                    <div className="space-y-2">
                      <Button variant="destructive" className="w-full justify-start">
                        <Trash2 className="mr-2 h-4 w-4" />
                        すべてのデータを削除
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        この操作は取り消すことができません。実行前に必ずバックアップを取ってください。
                      </p>
                    </div>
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