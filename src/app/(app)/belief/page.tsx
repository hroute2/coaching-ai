'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Sparkline, RichSparkline } from '@/components/charts/sparkline';
import { LineChart } from '@/components/charts/line-chart';
import { 
  Brain,
  TrendingUp,
  Calendar,
  Target,
  BookOpen,
  Lightbulb,
  ArrowRight,
  Plus,
  Eye,
  Star,
  Clock,
  Users,
  Award,
  Zap,
  MessageSquare,
  FileText,
  BarChart3,
  Heart
} from 'lucide-react';
import { 
  mockBeliefEntries, 
  mockBeliefDiagnosis, 
  mockBeliefTrends, 
  generateBeliefProgressData,
  mockInspirationContent
} from '@/lib/belief';

export default function BeliefHomePage() {
  const [activeTab, setActiveTab] = useState('overview');

  // Get latest data
  const latestDiagnosis = mockBeliefDiagnosis;
  const recentEntries = mockBeliefEntries.slice(0, 3);
  const currentTrends = mockBeliefTrends.slice(0, 2);
  const progressData = generateBeliefProgressData(8);

  // Calculate stats
  const beliefStats = {
    totalEntries: mockBeliefEntries.length,
    weekStreak: 12,
    averageClarity: 7.8,
    growth: '+15%',
    completedActions: 28,
    activeBeliefs: mockBeliefEntries.length
  };

  const recentActivities = [
    { type: 'entry', title: '新しい信念を追加', time: '2時間前', icon: Plus },
    { type: 'analysis', title: '週次分析完了', time: '1日前', icon: BarChart3 },
    { type: 'reflection', title: '深い振り返りを実施', time: '2日前', icon: Lightbulb },
    { type: 'action', title: 'アクションプランを更新', time: '3日前', icon: Target }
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
            <Brain className="h-8 w-8 text-primary" />
            信念ダッシュボード
          </h1>
          <p className="text-muted-foreground mt-2">
            あなたの信念システムの成長と変化を可視化します
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" asChild>
            <a href="/belief/diagnosis">
              <Brain className="h-4 w-4 mr-2" />
              診断を受ける
            </a>
          </Button>
          <Button asChild>
            <a href="/belief/journal">
              <Plus className="h-4 w-4 mr-2" />
              新しいエントリー
            </a>
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">概要</TabsTrigger>
          <TabsTrigger value="progress">進捗</TabsTrigger>
          <TabsTrigger value="insights">インサイト</TabsTrigger>
          <TabsTrigger value="resources">リソース</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { 
                      label: '信念エントリー', 
                      value: beliefStats.totalEntries, 
                      icon: '📝', 
                      color: 'text-blue-600',
                      trend: '+3 今週'
                    },
                    { 
                      label: '平均明確度', 
                      value: beliefStats.averageClarity.toFixed(1), 
                      icon: '🔍', 
                      color: 'text-green-600',
                      trend: beliefStats.growth
                    },
                    { 
                      label: '継続日数', 
                      value: beliefStats.weekStreak, 
                      icon: '🔥', 
                      color: 'text-orange-600',
                      trend: '新記録！'
                    }
                  ].map((stat, index) => (
                    <Card key={index} className="hover:shadow-lg transition-all duration-200">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-2xl">{stat.icon}</div>
                          <Badge variant="secondary" className="text-xs">
                            {stat.trend}
                          </Badge>
                        </div>
                        <div className={`text-2xl font-bold ${stat.color} mb-2`}>
                          {stat.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {stat.label}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>

              {/* Recent Diagnosis */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Brain className="h-5 w-5" />
                        最新の診断結果
                      </span>
                      <Button variant="ghost" size="sm" asChild>
                        <a href="/belief/diagnosis">
                          詳細を見る <ArrowRight className="ml-1 h-4 w-4" />
                        </a>
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">信念診断結果</h4>
                          <p className="text-sm text-muted-foreground">
                            {latestDiagnosis.createdAt.toLocaleDateString('ja-JP')}
                          </p>
                        </div>
                        <Badge variant="default" className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          完了
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {latestDiagnosis.aiAnalysis.topConstraints.map((constraint, index) => (
                          <div key={index} className="text-center space-y-2">
                            <div className="text-sm font-medium">{constraint.theme}</div>
                            <div className="text-lg font-bold text-primary">
                              {constraint.impact}/10
                            </div>
                            <Progress value={constraint.impact * 10} className="h-1" />
                          </div>
                        ))}
                      </div>

                      <div className="p-3 bg-muted/30 rounded-lg">
                        <p className="text-sm">
                          <span className="font-medium">主要提案:</span> {latestDiagnosis.aiAnalysis.recommendations[0].title}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Entries */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        最近のエントリー
                      </span>
                      <Button variant="ghost" size="sm" asChild>
                        <a href="/belief/journal">
                          すべて見る <ArrowRight className="ml-1 h-4 w-4" />
                        </a>
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentEntries.map((entry, index) => (
                      <div 
                        key={entry.id}
                        className="flex items-start gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div className="w-3 h-3 rounded-full mt-2 bg-green-500" />
                        <div className="flex-1">
                          <h4 className="font-medium mb-1">{entry.title}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {entry.memo || entry.afterBelief}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {entry.createdAt.toLocaleDateString('ja-JP')}
                            </span>
                            <span className="flex items-center gap-1">
                              <Target className="h-3 w-3" />
                              影響度: {entry.emotionalImpact}/10
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {entry.tags[0]}
                            </Badge>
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
              {/* Progress Chart */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      成長トレンド
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RichSparkline
                      label="平均明確度"
                      value="7.8"
                      change={{
                        value: "+1.2",
                        trend: "up"
                      }}
                      data={progressData.map(d => d.impact)}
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

              {/* Active Trends */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="h-4 w-4" />
                      注目トレンド
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {currentTrends.map((trend, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{trend.period}</span>
                          <Badge variant={trend.averageImpact > 7 ? 'default' : 'secondary'} className="text-xs">
                            ↗ {(trend.positiveRatio * 100).toFixed(0)}%
                          </Badge>
                        </div>
                        <Progress 
                          value={trend.averageImpact * 10} 
                          className="h-2" 
                        />
                        <p className="text-xs text-muted-foreground">
                          総エントリー: {trend.totalEntries}件
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      最近の活動
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.type === 'entry' ? 'bg-blue-500' :
                          activity.type === 'analysis' ? 'bg-green-500' :
                          activity.type === 'reflection' ? 'bg-purple-500' : 'bg-orange-500'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{activity.title}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                        <activity.icon className="h-3 w-3 text-muted-foreground" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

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
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="/belief/diagnosis">
                        <Brain className="mr-3 h-4 w-4" />
                        信念診断
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="/belief/journal">
                        <Plus className="mr-3 h-4 w-4" />
                        新エントリー
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="/belief/trends">
                        <TrendingUp className="mr-3 h-4 w-4" />
                        トレンド分析
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="/belief/inspire">
                        <Lightbulb className="mr-3 h-4 w-4" />
                        インスピレーション
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </TabsContent>

        {/* Progress Tab */}
        <TabsContent value="progress" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  成長の軌跡
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LineChart
                  data={progressData}
                  lines={[
                    { 
                      dataKey: 'clarity', 
                      stroke: '#6366f1', 
                      name: '明確度',
                      strokeWidth: 3
                    },
                    { 
                      dataKey: 'confidence', 
                      stroke: '#10b981', 
                      name: '確信度',
                      strokeWidth: 3
                    }
                  ]}
                  xAxisKey="week"
                  height={300}
                  className="mt-4"
                />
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {latestDiagnosis.aiAnalysis.recommendations.slice(0, 2).map((recommendation, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Lightbulb className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium mb-2">提案 {index + 1}</h4>
                        <p className="text-sm text-muted-foreground">
                          {recommendation.title}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockInspirationContent.slice(0, 6).map((content, index) => (
                <Card key={content.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="text-3xl">💭</div>
                      <div>
                        <h3 className="font-semibold mb-2">{content.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {content.before} → {content.after}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {content.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Heart className="h-3 w-3 fill-current text-red-500" />
                          {content.likes}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}