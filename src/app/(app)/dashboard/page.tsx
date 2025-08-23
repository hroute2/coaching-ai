'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
  Clock
} from 'lucide-react';
import { 
  mockTeamKPIs, 
  generateSparklineData, 
  generateMonthlyData, 
  generateOutcomeData,
  generateMotivationTrend,
  mockAISuggestions 
} from '@/lib/data';

export default function DashboardPage() {
  // Generate dynamic data for charts
  const monthlyData = generateMonthlyData();
  const outcomeData = generateOutcomeData();
  const motivationData = generateMotivationTrend();
  
  // Enhanced KPI data with sparklines
  const enhancedKPIs = mockTeamKPIs.map((kpi, index) => ({
    ...kpi,
    sparklineData: generateSparklineData(30),
    icon: [Target, Users, TrendingUp, Zap][index],
    value: kpi.metric === 'チーム平均満足度' ? kpi.current.toFixed(1) : 
           kpi.metric === 'アクティブユーザー' ? kpi.current.toString() : 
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
                      name: '件数',
                      radius: [4, 4, 0, 0]
                    }
                  ]}
                  xAxisKey="type"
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
                    信念の診断
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start h-12" asChild>
                  <a href="/reports">
                    <BarChart3 className="mr-3 h-4 w-4" />
                    レポートを生成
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
                  label="平均モチベーション"
                  value="7.4"
                  change={{
                    value: "+0.8",
                    trend: "up"
                  }}
                  data={motivationData.map(d => d.motivation)}
                  width={200}
                  height={60}
                  color="#6366f1"
                  className="mb-4"
                />
                <p className="text-xs text-muted-foreground">
                  過去8週間の推移（10点満点）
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
                <h3 className="text-lg font-semibold">おかえりなさい、田中さん 👋</h3>
                <p className="text-muted-foreground mt-1">
                  今週は目標の87%を達成されています。素晴らしい進捗です！
                </p>
                <Button className="mt-4" size="sm" asChild>
                  <a href="/reviews">
                    今日の振り返りを始める
                  </a>
                </Button>
              </div>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/30">
                レベル 12
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}