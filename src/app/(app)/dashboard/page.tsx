'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Sparkline, RichSparkline } from '@/components/charts/sparkline';
import { LineChart } from '@/components/charts/line-chart';
import { BarChart } from '@/components/charts/bar-chart';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Calendar,
  MessageSquare,
  Brain,
  BarChart3,
  Activity,
  Clock,
  BookOpen,
  Heart
} from 'lucide-react';
import { mockAISuggestions } from '@/lib/data';
import { 
  calculateRealUserMetrics,
  generateRealMonthlyData,
  generateRealOutcomeData,
  generateRealSparklineData,
  generateRealMotivationTrend,
  calculateRealGoalProgress
} from '@/lib/real-data-calculator';

export default function DashboardPage() {
  // Calculate real user metrics
  const userMetrics = calculateRealUserMetrics();
  
  // Generate real data for charts
  const monthlyData = generateRealMonthlyData();
  const outcomeData = generateRealOutcomeData();
  const motivationData = generateRealMotivationTrend();
  const goalProgress = calculateRealGoalProgress();
  
  // Real KPI data
  const realKPIs = [
    {
      metric: '目標達成率',
      current: userMetrics.goalAchievementRate.current,
      target: 85,
      trend: userMetrics.goalAchievementRate.change > 0 ? 'up' as const : 'down' as const,
      changePercent: userMetrics.goalAchievementRate.change,
      description: `先週比で${Math.abs(userMetrics.goalAchievementRate.change)}%${userMetrics.goalAchievementRate.change > 0 ? '向上' : '低下'}`,
    },
    {
      metric: '満足度',
      current: userMetrics.satisfactionScore.current,
      target: 4.5,
      trend: userMetrics.satisfactionScore.change > 0 ? 'up' as const : 'down' as const,
      changePercent: userMetrics.satisfactionScore.change,
      description: `5点満点中${userMetrics.satisfactionScore.current}点`,
    },
    {
      metric: '生産性スコア',
      current: userMetrics.productivityScore.current,
      target: 8.5,
      trend: userMetrics.productivityScore.change > 0 ? 'up' as const : 'down' as const,
      changePercent: userMetrics.productivityScore.change,
      description: `10点満点中${userMetrics.productivityScore.current}点`,
    },
    {
      metric: 'AI提案採用率',
      current: userMetrics.aiAdoptionRate.current,
      target: 75,
      trend: userMetrics.aiAdoptionRate.change > 0 ? 'up' as const : 'down' as const,
      changePercent: userMetrics.aiAdoptionRate.change,
      description: '先月比で大幅改善',
    }
  ];
  
  // Enhanced KPI data with real sparklines
  const enhancedKPIs = realKPIs.map((kpi, index) => ({
    ...kpi,
    sparklineData: generateRealSparklineData(kpi.metric, 30),
    icon: [Target, Heart, TrendingUp, Zap][index],
    value: kpi.metric === '満足度' ? kpi.current.toFixed(1) : 
           kpi.metric === '生産性スコア' ? kpi.current.toFixed(1) :
           `${kpi.current}%`,
    change: kpi.changePercent > 0 ? `+${kpi.changePercent.toFixed(1)}%` : `${kpi.changePercent.toFixed(1)}%`,
    trend: kpi.trend
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">ダッシュボード</h1>
            <p className="text-muted-foreground mt-2">
              チームとあなたのパフォーマンス概要
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="success" className="px-3 py-1">
              システム正常
            </Badge>
            <Button className="shadow-lg">
              <Plus className="mr-2 h-4 w-4" />
              新しいチェックイン
            </Button>
          </div>
        </div>
      </motion.div>

      {/* KPI Cards with Sparklines */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {enhancedKPIs.map((kpi, index) => (
          <motion.div
            key={kpi.metric}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {kpi.metric}
                </CardTitle>
                <kpi.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-2xl font-bold tabular-nums">{kpi.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {kpi.description}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {kpi.trend === 'up' ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500" />
                    ) : kpi.trend === 'down' ? (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    ) : (
                      <Activity className="h-4 w-4 text-gray-500" />
                    )}
                    <span className={`text-sm font-medium tabular-nums ${
                      kpi.trend === 'up' ? 'text-green-600' : 
                      kpi.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {kpi.change}
                    </span>
                  </div>
                </div>
                
                {/* Sparkline */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-muted-foreground">30日間の推移</span>
                  <Sparkline 
                    data={kpi.sparklineData}
                    width={80}
                    height={24}
                    color={kpi.trend === 'up' ? '#22c55e' : kpi.trend === 'down' ? '#ef4444' : '#6366f1'}
                    fillColor={kpi.trend === 'up' ? 'rgba(34, 197, 94, 0.1)' : kpi.trend === 'down' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)'}
                    strokeWidth={1.5}
                    showArea={true}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts and Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Monthly Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  月次パフォーマンス推移
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LineChart
                  data={monthlyData}
                  lines={[
                    { 
                      dataKey: 'commitment', 
                      stroke: '#6366f1', 
                      name: 'コミットメント率',
                      strokeWidth: 3
                    },
                    { 
                      dataKey: 'completion', 
                      stroke: '#10b981', 
                      name: '完了率',
                      strokeWidth: 3
                    }
                  ]}
                  xAxisKey="month"
                  height={300}
                  className="mt-4"
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* Outcome Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  成果タイプ別分布
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart
                  data={outcomeData}
                  bars={[
                    { 
                      dataKey: 'value', 
                      fill: '#6366f1', 
                      name: '割合（%）',
                      radius: [4, 4, 0, 0]
                    }
                  ]}
                  xAxisKey="category"
                  height={300}
                  className="mt-4"
                />
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">クイックアクション</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start h-12" asChild>
                  <a href="/checkin">
                    <Calendar className="mr-3 h-4 w-4" />
                    新しいチェックイン
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start h-12" asChild>
                  <a href="/coach">
                    <MessageSquare className="mr-3 h-4 w-4" />
                    AIコーチングを開始
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start h-12" asChild>
                  <a href="/belief/diagnosis">
                    <Brain className="mr-3 h-4 w-4" />
                    AI信念分析
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start h-12" asChild>
                  <a href="/belief">
                    <Heart className="mr-3 h-4 w-4" />
                    信念ダッシュボード
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Motivation Trend */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  モチベーション推移
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RichSparkline
                  label="平均エネルギー"
                  value={motivationData.length > 0 ? (motivationData.reduce((sum, d) => sum + d.energy, 0) / motivationData.length).toFixed(1) : "0.0"}
                  change={{
                    value: motivationData.length > 1 ? 
                      `${motivationData[motivationData.length - 1].energy > motivationData[0].energy ? '+' : ''}${(motivationData[motivationData.length - 1].energy - motivationData[0].energy).toFixed(1)}` : 
                      "+0.0",
                    trend: motivationData.length > 1 && motivationData[motivationData.length - 1].energy > motivationData[0].energy ? "up" : "down"
                  }}
                  data={motivationData.map(d => d.energy)}
                  width={200}
                  height={60}
                  color="#6366f1"
                  className="mb-4"
                />
                <p className="text-xs text-muted-foreground">
                  過去7日間の推移（10点満点）
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Suggestions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="h-4 w-4" />
                  AI提案
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockAISuggestions.slice(0, 2).map((suggestion, index) => (
                  <div
                    key={suggestion.id}
                    className="p-3 rounded-lg bg-muted/50 border border-muted"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Badge 
                        variant={suggestion.priority === 'high' ? 'destructive' : 
                                suggestion.priority === 'medium' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {suggestion.priority === 'high' ? '高' : 
                         suggestion.priority === 'medium' ? '中' : '低'}
                      </Badge>
                      <Clock className="h-3 w-3 text-muted-foreground" />
                    </div>
                    <h4 className="font-medium text-sm mb-1">{suggestion.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {suggestion.message}
                    </p>
                  </div>
                ))}
                <Button variant="ghost" size="sm" className="w-full">
                  すべての提案を見る
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Long-term Goals Progress */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  長期目標進捗
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="text-sm font-medium text-muted-foreground">年間目標</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">生産性向上 30%</span>
                      <span className={`text-sm font-medium ${goalProgress.annual.productivity >= 60 ? 'text-green-600' : goalProgress.annual.productivity >= 30 ? 'text-orange-600' : 'text-red-600'}`}>
                        {goalProgress.annual.productivity}%
                      </span>
                    </div>
                    <Progress value={goalProgress.annual.productivity} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">新スキル習得 5つ</span>
                      <span className={`text-sm font-medium ${goalProgress.annual.skills >= 60 ? 'text-green-600' : goalProgress.annual.skills >= 30 ? 'text-orange-600' : 'text-red-600'}`}>
                        {goalProgress.annual.skills}%
                      </span>
                    </div>
                    <Progress value={goalProgress.annual.skills} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">ワークライフバランス</span>
                      <span className={`text-sm font-medium ${goalProgress.annual.workLifeBalance >= 60 ? 'text-green-600' : goalProgress.annual.workLifeBalance >= 30 ? 'text-orange-600' : 'text-red-600'}`}>
                        {goalProgress.annual.workLifeBalance}%
                      </span>
                    </div>
                    <Progress value={goalProgress.annual.workLifeBalance} className="h-2" />
                  </div>
                </div>

                <div className="border-t pt-3 space-y-3">
                  <div className="text-sm font-medium text-muted-foreground">四半期目標</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">AIコーチング活用</span>
                      <span className={`text-sm font-medium ${goalProgress.quarterly.aiCoaching >= 60 ? 'text-green-600' : goalProgress.quarterly.aiCoaching >= 30 ? 'text-orange-600' : 'text-red-600'}`}>
                        {goalProgress.quarterly.aiCoaching}%
                      </span>
                    </div>
                    <Progress value={goalProgress.quarterly.aiCoaching} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">個人プロジェクト</span>
                      <span className={`text-sm font-medium ${goalProgress.quarterly.personalProjects >= 60 ? 'text-green-600' : goalProgress.quarterly.personalProjects >= 30 ? 'text-orange-600' : 'text-red-600'}`}>
                        {goalProgress.quarterly.personalProjects}%
                      </span>
                    </div>
                    <Progress value={goalProgress.quarterly.personalProjects} className="h-2" />
                  </div>
                </div>

                <div className="border-t pt-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">価値観整合性</span>
                    <div className="flex items-center gap-1">
                      <span className={`text-lg font-bold ${goalProgress.valueAlignment >= 7 ? 'text-green-600' : goalProgress.valueAlignment >= 5 ? 'text-orange-600' : 'text-red-600'}`}>
                        {goalProgress.valueAlignment}
                      </span>
                      <span className="text-xs text-muted-foreground">/10</span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    今週の活動と価値観の平均整合度
                  </div>
                </div>

                <Button variant="ghost" size="sm" className="w-full">
                  詳細な進捗を確認する
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Welcome Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">おかえりなさい、石井さん 👋</h3>
                <p className="text-muted-foreground mt-1">
                  今週は目標の{userMetrics.goalAchievementRate.current}%を達成されています。
                  {userMetrics.goalAchievementRate.current >= 80 ? '素晴らしい進捗です！' : 
                   userMetrics.goalAchievementRate.current >= 60 ? '順調に進んでいます！' : 
                   '今週もがんばりましょう！'}
                </p>
                <Button className="mt-4" size="sm" asChild>
                  <a href="/checkin">
                    {userMetrics.totalActivities === 0 ? 'はじめてのチェックイン' : '今日のチェックイン'}
                  </a>
                </Button>
              </div>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/30">
                連続活動 {userMetrics.streakDays}日
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}