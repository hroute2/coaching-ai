'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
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
import { mockUsers, mockCheckIns, type CheckIn } from '@/lib/data';

export default function CheckInPage() {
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

  const today = new Date();
  const latestCheckIn = mockCheckIns[0];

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
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    // Reset form or navigate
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
            {mockCheckIns.length}回目
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-2">
            <Clock className="h-3 w-3" />
            平均完了時間: 5分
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
                <div className="text-sm text-muted-foreground">
                  {latestCheckIn.date.toLocaleDateString('ja-JP')}
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium">完了した目標</div>
                  {latestCheckIn.goals.completed.map((goal, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-3 w-3 text-green-500" />
                      {goal}
                    </div>
                  ))}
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

                {latestCheckIn.aiSuggestions && (
                  <div className="pt-2 border-t">
                    <div className="text-sm font-medium mb-2">AI提案より</div>
                    <div className="text-xs text-muted-foreground">
                      {latestCheckIn.aiSuggestions[0]}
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
                    <span className="font-medium">5/7</span>
                  </div>
                  <Progress value={71} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>目標達成率</span>
                    <span className="font-medium">87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 text-center">
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">平均満足度</div>
                    <div className="text-lg font-bold text-green-600">8.2</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">継続日数</div>
                    <div className="text-lg font-bold text-blue-600">28</div>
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