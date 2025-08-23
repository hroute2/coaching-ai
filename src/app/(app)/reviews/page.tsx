'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Sparkline } from '@/components/charts/sparkline';
import { 
  Calendar as CalendarIcon,
  TrendingUp,
  Target,
  Award,
  Clock,
  FileText,
  ChevronRight,
  Plus,
  Filter,
  Download,
  Star,
  Lightbulb,
  ArrowRight
} from 'lucide-react';
import { mockCheckIns, generateSparklineData, generateMotivationTrend } from '@/lib/data';

export default function ReviewsPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [reviewPeriod, setReviewPeriod] = useState<'weekly' | 'monthly' | 'quarterly'>('weekly');
  const [activeTab, setActiveTab] = useState('overview');

  // Mock review data
  const weeklyReviews = [
    {
      id: '1',
      period: '2024年1月第3週',
      date: new Date('2024-01-21'),
      status: 'completed',
      achievements: ['新機能プロトタイプ完成', 'チーム効率20%向上', 'ユーザーフィードバック分析完了'],
      challenges: ['デザインレビューの遅延', 'リソース配分の調整'],
      learnings: ['早期のステークホルダー関与の重要性', 'プロトタイピングツールの活用方法'],
      goals: ['来週は実装フェーズに移行', 'ユーザーテストの計画策定'],
      satisfaction: 8,
      productivity: 9
    },
    {
      id: '2', 
      period: '2024年1月第2週',
      date: new Date('2024-01-14'),
      status: 'completed',
      achievements: ['要件定義完了', 'チーム構成決定', 'タイムライン策定'],
      challenges: ['スコープの曖昧さ', 'ツール選定に時間がかかった'],
      learnings: ['詳細な要件定義の価値', 'チーム間コミュニケーションの重要性'],
      goals: ['プロトタイプ開発開始', 'デザインシステム構築'],
      satisfaction: 7,
      productivity: 7
    }
  ];

  const currentWeekStats = {
    checkIns: 5,
    goalsAchieved: 12,
    totalGoals: 15,
    avgSatisfaction: 8.2,
    avgProductivity: 8.8,
    streakDays: 28
  };

  const motivationData = generateMotivationTrend(8);
  const productivityData = generateSparklineData(30);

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
          <h1 className="text-3xl font-bold tracking-tight">振り返り</h1>
          <p className="text-muted-foreground mt-2">
            定期的な振り返りで成長を加速させましょう
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            レポート出力
          </Button>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            新しい振り返り
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">概要</TabsTrigger>
          <TabsTrigger value="weekly">週次振り返り</TabsTrigger>
          <TabsTrigger value="monthly">月次振り返り</TabsTrigger>
          <TabsTrigger value="insights">インサイト</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Current Week Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5" />
                      今週のサマリー
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'チェックイン', value: currentWeekStats.checkIns, total: 7, icon: '📅', color: 'text-blue-600' },
                        { label: '目標達成', value: currentWeekStats.goalsAchieved, total: currentWeekStats.totalGoals, icon: '🎯', color: 'text-green-600' },
                        { label: '平均満足度', value: currentWeekStats.avgSatisfaction.toFixed(1), total: 10, icon: '😊', color: 'text-orange-600' },
                        { label: '継続日数', value: currentWeekStats.streakDays, total: null, icon: '🔥', color: 'text-red-600' }
                      ].map((stat, index) => (
                        <div key={index} className="text-center space-y-2">
                          <div className="text-2xl">{stat.icon}</div>
                          <div className={`text-2xl font-bold ${stat.color}`}>
                            {stat.value}
                            {stat.total && <span className="text-sm text-muted-foreground">/{stat.total}</span>}
                          </div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                          {stat.total && (
                            <Progress 
                              value={(Number(stat.value) / stat.total) * 100} 
                              className="h-1" 
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Reviews */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        最近の振り返り
                      </span>
                      <Button variant="ghost" size="sm" className="text-primary">
                        すべて表示 <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {weeklyReviews.slice(0, 2).map((review, index) => (
                      <div 
                        key={review.id}
                        className="p-4 rounded-lg border bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="font-medium">{review.period}</h4>
                            <p className="text-sm text-muted-foreground">
                              {review.date.toLocaleDateString('ja-JP')}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <Star className="h-3 w-3" />
                              {review.satisfaction}/10
                            </Badge>
                            <Badge variant="outline">完了</Badge>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <span className="text-sm font-medium text-green-600">🏆 主な成果: </span>
                            <span className="text-sm">{review.achievements[0]}</span>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-blue-600">💡 学び: </span>
                            <span className="text-sm">{review.learnings[0]}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Calendar */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">カレンダー</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md border-0"
                    />
                  </CardContent>
                </Card>
              </motion.div>

              {/* Trend Charts */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      トレンド
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">生産性</span>
                        <span className="text-sm text-muted-foreground">30日間</span>
                      </div>
                      <Sparkline 
                        data={productivityData}
                        width={200}
                        height={40}
                        color="#6366f1"
                        showArea={true}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">満足度</span>
                        <Badge variant="outline" className="text-xs">↗ +0.8</Badge>
                      </div>
                      <Sparkline 
                        data={motivationData.map(d => d.motivation)}
                        width={200}
                        height={40}
                        color="#10b981"
                        showArea={true}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </TabsContent>

        {/* Weekly Reviews Tab */}
        <TabsContent value="weekly" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {weeklyReviews.map((review, index) => (
              <Card key={review.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5" />
                      {review.period}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">満足度: {review.satisfaction}/10</Badge>
                      <Badge variant="outline">生産性: {review.productivity}/10</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Achievements */}
                    <div className="space-y-3">
                      <h4 className="font-medium flex items-center gap-2 text-green-600">
                        <Award className="h-4 w-4" />
                        達成したこと
                      </h4>
                      <ul className="space-y-2">
                        {review.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className="text-green-500 mt-1">✓</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Challenges */}
                    <div className="space-y-3">
                      <h4 className="font-medium flex items-center gap-2 text-orange-600">
                        <Target className="h-4 w-4" />
                        課題・困難
                      </h4>
                      <ul className="space-y-2">
                        {review.challenges.map((challenge, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className="text-orange-500 mt-1">!</span>
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Learnings */}
                    <div className="space-y-3">
                      <h4 className="font-medium flex items-center gap-2 text-blue-600">
                        <Lightbulb className="h-4 w-4" />
                        学んだこと
                      </h4>
                      <ul className="space-y-2">
                        {review.learnings.map((learning, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className="text-blue-500 mt-1">💡</span>
                            {learning}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Goals */}
                    <div className="space-y-3">
                      <h4 className="font-medium flex items-center gap-2 text-purple-600">
                        <ArrowRight className="h-4 w-4" />
                        来週への目標
                      </h4>
                      <ul className="space-y-2">
                        {review.goals.map((goal, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className="text-purple-500 mt-1">→</span>
                            {goal}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </TabsContent>

        {/* Monthly Reviews Tab */}
        <TabsContent value="monthly" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>月次振り返り</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>月次振り返りを開始してデータを蓄積しましょう</p>
                  <Button className="mt-4">
                    <Plus className="mr-2 h-4 w-4" />
                    最初の月次振り返りを作成
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  パフォーマンスインサイト
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <h4 className="font-medium text-blue-800 mb-2">最も生産的な時間帯</h4>
                    <p className="text-sm text-blue-700">
                      午前10-12時の目標達成率が最も高く、92%を記録しています。
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                    <h4 className="font-medium text-green-800 mb-2">成長トレンド</h4>
                    <p className="text-sm text-green-700">
                      過去4週間で満足度が平均0.8ポイント向上しています。
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-orange-50 border border-orange-200">
                    <h4 className="font-medium text-orange-800 mb-2">改善の機会</h4>
                    <p className="text-sm text-orange-700">
                      金曜日の生産性が他の曜日より15%低い傾向があります。
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                    <h4 className="font-medium text-purple-800 mb-2">強みの発見</h4>
                    <p className="text-sm text-purple-700">
                      プロジェクト開始時の計画立てが成功率を25%向上させています。
                    </p>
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