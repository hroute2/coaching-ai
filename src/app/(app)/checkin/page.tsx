'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Target, 
  Plus, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Calendar,
  Clock,
  Save,
  Send,
  Zap,
  Brain,
  MessageSquare
} from 'lucide-react';
import { currentUser, type CheckIn } from '@/lib/data';
import { 
  addCheckIn, 
  getTodayCheckIn, 
  getRecentCheckIns, 
  calculateCheckInStats 
} from '@/lib/checkin';

export default function CheckInPage() {
  const router = useRouter();
  const [currentGoals, setCurrentGoals] = useState<string[]>(['']);
  const [completedGoals, setCompletedGoals] = useState<string[]>([]);
  const [blockers, setBlockers] = useState<string[]>(['']);
  const [metrics, setMetrics] = useState({
    productivity: [7],
    satisfaction: [7], 
    energy: [6],
    stress: [4]
  });
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [todayCheckIn, setTodayCheckIn] = useState<CheckIn | null>(null);
  const [recentCheckIns, setRecentCheckIns] = useState<CheckIn[]>([]);
  const [weeklyStats, setWeeklyStats] = useState<any>({});

  // Long-term goal progress
  const [goalProgress, setGoalProgress] = useState({
    yearlyGoals: [
      { goal: '個人の生産性を前年比で30%向上させる', progress: 65, todayContribution: 0 },
      { goal: '新しいスキルを5つ以上習得する', progress: 40, todayContribution: 0 },
      { goal: '健康的なワークライフバランスを確立する', progress: 75, todayContribution: 0 }
    ],
    quarterlyGoals: [
      { goal: 'AIコーチングを活用した日次ルーティンを確立', progress: 85, todayContribution: 0 },
      { goal: '個人プロジェクトを進めて成果を出す', progress: 30, todayContribution: 0 }
    ],
    valueAlignment: 8 // 1-10 scale for how aligned today's activities were with personal values
  });

  const today = new Date();
  
  useEffect(() => {
    // 今日のチェックインがあるかチェック
    const existingCheckIn = getTodayCheckIn();
    setTodayCheckIn(existingCheckIn);
    
    // 最近のチェックインデータを取得
    const recent = getRecentCheckIns(7); // 過去7日間
    setRecentCheckIns(recent);
    
    // 週間統計を計算
    const stats = calculateCheckInStats(recent);
    setWeeklyStats(stats);
    
    // 既存のチェックインがある場合、フォームに反映
    if (existingCheckIn) {
      setCurrentGoals(existingCheckIn.goals.planned.length > 0 ? existingCheckIn.goals.planned : ['']);
      setCompletedGoals(existingCheckIn.goals.completed);
      setBlockers(existingCheckIn.goals.blockers.length > 0 ? existingCheckIn.goals.blockers : ['']);
      setMetrics({
        productivity: [existingCheckIn.metrics.productivity],
        satisfaction: [existingCheckIn.metrics.satisfaction],
        energy: [existingCheckIn.metrics.energy],
        stress: [existingCheckIn.metrics.stress]
      });
      setNotes(existingCheckIn.notes);
    }
  }, []);
  
  const latestCheckIn = recentCheckIns.length > 0 ? recentCheckIns[0] : null;

  const addGoal = () => {
    setCurrentGoals([...currentGoals, '']);
  };

  const addBlocker = () => {
    setBlockers([...blockers, '']);
  };

  const updateGoal = (index: number, value: string) => {
    const updated = [...currentGoals];
    updated[index] = value;
    setCurrentGoals(updated);
  };

  const updateBlocker = (index: number, value: string) => {
    const updated = [...blockers];
    updated[index] = value;
    setBlockers(updated);
  };

  const removeGoal = (index: number) => {
    setCurrentGoals(currentGoals.filter((_, i) => i !== index));
  };

  const removeBlocker = (index: number) => {
    setBlockers(blockers.filter((_, i) => i !== index));
  };

  const handleSubmit = async (isDraft: boolean = false) => {
    setIsSubmitting(true);
    
    try {
      // フィルタリングして空でない項目のみ保存
      const validGoals = currentGoals.filter(g => g.trim() !== '');
      const validBlockers = blockers.filter(b => b.trim() !== '');
      
      const checkInData: Omit<CheckIn, 'id'> = {
        userId: currentUser.id,
        date: new Date(),
        goals: {
          planned: validGoals,
          completed: completedGoals,
          blockers: validBlockers
        },
        metrics: {
          productivity: metrics.productivity[0],
          satisfaction: metrics.satisfaction[0],
          energy: metrics.energy[0],
          stress: metrics.stress[0]
        },
        notes: notes.trim(),
        aiSuggestions: [] // 後でAI機能を追加可能
      };
      
      // データを保存
      const savedCheckIn = addCheckIn(checkInData);
      
      if (!isDraft) {
        // 完了時はダッシュボードに遷移
        router.push('/dashboard');
      } else {
        // 下書き保存時は現在のページにとどまり、状態を更新
        setTodayCheckIn(savedCheckIn);
        alert('下書きを保存しました');
      }
    } catch (error) {
      console.error('チェックインの保存に失敗しました:', error);
      alert('保存に失敗しました。もう一度お試しください。');
    } finally {
      setIsSubmitting(false);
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
          <h1 className="text-3xl font-bold tracking-tight">今日のチェックイン</h1>
          <p className="text-muted-foreground mt-2">
            {today.toLocaleDateString('ja-JP', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              weekday: 'long'
            })}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="flex items-center gap-2">
            <Calendar className="h-3 w-3" />
            {recentCheckIns.length}回目
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-2">
            <Clock className="h-3 w-3" />
            {todayCheckIn ? '更新中' : '新規作成'}
          </Badge>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Goals Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  今日の目標
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {currentGoals.map((goal, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      placeholder="具体的な目標を入力..."
                      value={goal}
                      onChange={(e) => updateGoal(index, e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeGoal(index)}
                      disabled={currentGoals.length === 1}
                    >
                      ×
                    </Button>
                  </div>
                ))}
                <Button 
                  variant="outline" 
                  onClick={addGoal}
                  className="w-full"
                  disabled={currentGoals.length >= 5}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  目標を追加
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Metrics Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  今日の状態
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { key: 'productivity', label: '生産性', icon: '⚡', color: 'bg-blue-500' },
                  { key: 'satisfaction', label: '満足度', icon: '😊', color: 'bg-green-500' },
                  { key: 'energy', label: 'エネルギー', icon: '🔥', color: 'bg-orange-500' },
                  { key: 'stress', label: 'ストレス', icon: '😰', color: 'bg-red-500' }
                ].map((metric) => (
                  <div key={metric.key} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2 text-sm font-medium">
                        <span className="text-lg">{metric.icon}</span>
                        {metric.label}
                      </Label>
                      <Badge variant="outline" className="tabular-nums">
                        {metrics[metric.key as keyof typeof metrics][0]}/10
                      </Badge>
                    </div>
                    <Slider
                      value={metrics[metric.key as keyof typeof metrics]}
                      onValueChange={(value) => setMetrics(prev => ({ ...prev, [metric.key]: value }))}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Blockers Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  障害・課題
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {blockers.map((blocker, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      placeholder="障害や課題があれば入力..."
                      value={blocker}
                      onChange={(e) => updateBlocker(index, e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeBlocker(index)}
                      disabled={blockers.length === 1}
                    >
                      ×
                    </Button>
                  </div>
                ))}
                <Button 
                  variant="outline" 
                  onClick={addBlocker}
                  className="w-full"
                  disabled={blockers.length >= 3}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  課題を追加
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notes Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>メモ・振り返り</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="今日の気づき、学び、感謝したことなど自由にお書きください..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[120px] resize-none"
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* Long-term Goals Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  長期目標への貢献度
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  今日の活動が長期目標にどの程度貢献したかを入力してください
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="text-sm font-medium text-muted-foreground">年間目標</div>
                  {goalProgress.yearlyGoals.map((goal, index) => (
                    <div key={index} className="space-y-3 p-4 border rounded-lg bg-muted/20">
                      <div className="space-y-2">
                        <div className="text-sm font-medium">{goal.goal}</div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>現在の進捗: {goal.progress}%</span>
                          <Progress value={goal.progress} className="h-1.5 flex-1 max-w-20" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm">今日の貢献度 (0-10)</Label>
                        <Slider
                          value={[goal.todayContribution]}
                          onValueChange={([value]) => {
                            const newGoals = [...goalProgress.yearlyGoals];
                            newGoals[index].todayContribution = value;
                            setGoalProgress({ ...goalProgress, yearlyGoals: newGoals });
                          }}
                          max={10}
                          step={1}
                          className="w-full"
                        />
                        <div className="text-xs text-muted-foreground text-right">
                          {goal.todayContribution}/10
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="text-sm font-medium text-muted-foreground">四半期目標</div>
                  {goalProgress.quarterlyGoals.map((goal, index) => (
                    <div key={index} className="space-y-3 p-4 border rounded-lg bg-muted/20">
                      <div className="space-y-2">
                        <div className="text-sm font-medium">{goal.goal}</div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>現在の進捗: {goal.progress}%</span>
                          <Progress value={goal.progress} className="h-1.5 flex-1 max-w-20" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm">今日の貢献度 (0-10)</Label>
                        <Slider
                          value={[goal.todayContribution]}
                          onValueChange={([value]) => {
                            const newGoals = [...goalProgress.quarterlyGoals];
                            newGoals[index].todayContribution = value;
                            setGoalProgress({ ...goalProgress, quarterlyGoals: newGoals });
                          }}
                          max={10}
                          step={1}
                          className="w-full"
                        />
                        <div className="text-xs text-muted-foreground text-right">
                          {goal.todayContribution}/10
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 p-4 border rounded-lg bg-muted/20">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">価値観との整合性</Label>
                    <p className="text-xs text-muted-foreground">
                      今日の活動は自分の価値観とどの程度合致していましたか？
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Slider
                      value={[goalProgress.valueAlignment]}
                      onValueChange={([value]) => {
                        setGoalProgress({ ...goalProgress, valueAlignment: value });
                      }}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>合致しない</span>
                      <span>{goalProgress.valueAlignment}/10</span>
                      <span>完全に合致</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Submit Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex gap-4"
          >
            <Button
              variant="outline"
              onClick={() => handleSubmit(true)}
              disabled={isSubmitting}
              className="flex-1"
            >
              <Save className="mr-2 h-4 w-4" />
              下書き保存
            </Button>
            <Button
              onClick={() => handleSubmit(false)}
              disabled={isSubmitting}
              className="flex-1"
            >
              <Send className="mr-2 h-4 w-4" />
              {isSubmitting ? '送信中...' : 'チェックイン完了'}
            </Button>
          </motion.div>

          {/* AI Enhancement Suggestions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  AI機能で深掘り
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  今日の状況をさらに深く理解し、成長につなげませんか？
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href="/belief/journal">
                      <Brain className="mr-2 h-4 w-4" />
                      信念を記録
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="/coach">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      AIと相談
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Previous Check-in */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">前回のチェックイン</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {latestCheckIn ? (
                  <>
                    <div className="text-sm text-muted-foreground">
                      {latestCheckIn.date.toLocaleDateString('ja-JP')}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="text-sm font-medium">完了した目標</div>
                      {latestCheckIn.goals.completed.length > 0 ? (
                        latestCheckIn.goals.completed.map((goal, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-3 w-3 text-green-500" />
                            {goal}
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-muted-foreground">完了した目標はありません</div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      {[
                        { label: '生産性', value: latestCheckIn.metrics.productivity, color: 'text-blue-600' },
                        { label: '満足度', value: latestCheckIn.metrics.satisfaction, color: 'text-green-600' }
                      ].map((metric) => (
                        <div key={metric.label} className="space-y-1">
                          <div className="text-xs text-muted-foreground">{metric.label}</div>
                          <div className={`text-lg font-bold ${metric.color}`}>
                            {metric.value}/10
                          </div>
                        </div>
                      ))}
                    </div>

                    {latestCheckIn.aiSuggestions && latestCheckIn.aiSuggestions.length > 0 && (
                      <div className="pt-2 border-t">
                        <div className="text-sm font-medium mb-2">AI提案より</div>
                        <div className="text-xs text-muted-foreground">
                          {latestCheckIn.aiSuggestions[0]}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-4">
                    <div className="text-sm text-muted-foreground">
                      まだチェックインがありません
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Progress Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">今週の進捗</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>チェックイン回数</span>
                    <span className="font-medium">{recentCheckIns.length}/7</span>
                  </div>
                  <Progress value={Math.round((recentCheckIns.length / 7) * 100)} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>目標達成率</span>
                    <span className="font-medium">{Math.round(weeklyStats.goalAchievementRate || 0)}%</span>
                  </div>
                  <Progress value={weeklyStats.goalAchievementRate || 0} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 text-center">
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">平均満足度</div>
                    <div className="text-lg font-bold text-green-600">
                      {(weeklyStats.avgSatisfaction || 0).toFixed(1)}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">継続日数</div>
                    <div className="text-lg font-bold text-blue-600">{recentCheckIns.length}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}