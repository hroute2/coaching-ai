'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LineChart } from '@/components/charts/line-chart';
import { BarChart } from '@/components/charts/bar-chart';
import { Sparkline } from '@/components/charts/sparkline';
import { 
  TrendingUp,
  BarChart3,
  Calendar,
  Target,
  Lightbulb,
  ArrowUp,
  ArrowDown,
  Minus,
  Filter,
  Download,
  Share2,
  RefreshCw
} from 'lucide-react';
import { mockBeliefTrends, generateBeliefProgressData, mockBeliefEntries } from '@/lib/belief';

export default function BeliefTrendsPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('3months');
  const [category, setCategory] = useState('all');

  const progressData = generateBeliefProgressData(12);
  
  // Calculate trend data
  const clarityTrend = {
    current: 7.8,
    previous: 7.2,
    change: 0.6,
    direction: 'up' as const
  };

  const confidenceTrend = {
    current: 7.5,
    previous: 7.0,
    change: 0.5,
    direction: 'up' as const
  };

  const categoryDistribution = [
    { category: 'キャリア', count: 12, percentage: 35 },
    { category: '人間関係', count: 8, percentage: 24 },
    { category: '個人成長', count: 7, percentage: 21 },
    { category: '価値観', count: 7, percentage: 20 }
  ];

  const statusDistribution = [
    { status: 'アクティブ', count: 18, color: '#22c55e' },
    { status: '変化中', count: 8, color: '#3b82f6' },
    { status: '疑問あり', count: 5, color: '#f59e0b' },
    { status: 'アーカイブ', count: 3, color: '#6b7280' }
  ];

  const monthlyActivity = [
    { month: '9月', entries: 5, clarity: 7.2, confidence: 6.8 },
    { month: '10月', entries: 8, clarity: 7.5, confidence: 7.1 },
    { month: '11月', entries: 6, clarity: 7.6, confidence: 7.3 },
    { month: '12月', entries: 9, clarity: 7.8, confidence: 7.5 },
    { month: '1月', entries: 7, clarity: 7.9, confidence: 7.6 }
  ];

  const getTrendIcon = (direction: 'up' | 'down' | 'stable') => {
    switch (direction) {
      case 'up': return <ArrowUp className="h-4 w-4 text-green-500" />;
      case 'down': return <ArrowDown className="h-4 w-4 text-red-500" />;
      default: return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTrendColor = (direction: 'up' | 'down' | 'stable') => {
    switch (direction) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      default: return 'text-gray-600';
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
            <TrendingUp className="h-8 w-8 text-primary" />
            トレンド分析
          </h1>
          <p className="text-muted-foreground mt-2">
            信念の変化パターンと成長の軌跡を分析します
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">過去1ヶ月</SelectItem>
              <SelectItem value="3months">過去3ヶ月</SelectItem>
              <SelectItem value="6months">過去6ヶ月</SelectItem>
              <SelectItem value="1year">過去1年</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            レポート出力
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">概要</TabsTrigger>
          <TabsTrigger value="progress">進捗</TabsTrigger>
          <TabsTrigger value="categories">カテゴリー分析</TabsTrigger>
          <TabsTrigger value="insights">インサイト</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Metrics */}
            <div className="lg:col-span-2 space-y-6">
              {/* Key Trends */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      主要トレンド
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">明確度の推移</h4>
                          <div className="flex items-center gap-1">
                            {getTrendIcon(clarityTrend.direction)}
                            <span className={`text-sm font-medium ${getTrendColor(clarityTrend.direction)}`}>
                              +{clarityTrend.change}
                            </span>
                          </div>
                        </div>
                        <div className="text-3xl font-bold text-primary">
                          {clarityTrend.current}
                        </div>
                        <Sparkline 
                          data={progressData.slice(-8).map(d => d.impact)}
                          width={200}
                          height={40}
                          color="#6366f1"
                          showArea={true}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">確信度の推移</h4>
                          <div className="flex items-center gap-1">
                            {getTrendIcon(confidenceTrend.direction)}
                            <span className={`text-sm font-medium ${getTrendColor(confidenceTrend.direction)}`}>
                              +{confidenceTrend.change}
                            </span>
                          </div>
                        </div>
                        <div className="text-3xl font-bold text-green-600">
                          {confidenceTrend.current}
                        </div>
                        <Sparkline 
                          data={progressData.slice(-8).map(d => d.positiveRatio)}
                          width={200}
                          height={40}
                          color="#10b981"
                          showArea={true}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Monthly Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      月次活動サマリー
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <LineChart
                      data={monthlyActivity}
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
                      xAxisKey="month"
                      height={300}
                      className="mt-4"
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Category Distribution */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">カテゴリー分布</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {categoryDistribution.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{item.category}</span>
                          <span className="text-muted-foreground">{item.count}件</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="h-2 bg-primary rounded-full transition-all duration-500"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Status Overview */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">ステータス概要</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {statusDistribution.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-sm">{item.status}</span>
                        </div>
                        <Badge variant="outline">{item.count}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Trends */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">注目すべき変化</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockBeliefTrends.slice(0, 3).map((trend, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{trend.period}</span>
                          <Badge variant={trend.averageImpact > 7 ? 'default' : 'secondary'} className="text-xs">
                            ↗ {(trend.positiveRatio * 100).toFixed(0)}%
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          総エントリー: {trend.totalEntries}件、平均影響度: {trend.averageImpact}
                        </p>
                      </div>
                    ))}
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
                  長期進捗トレンド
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
                    },
                    { 
                      dataKey: 'actionability', 
                      stroke: '#f59e0b', 
                      name: '実行可能性',
                      strokeWidth: 3
                    }
                  ]}
                  xAxisKey="week"
                  height={400}
                  className="mt-4"
                />
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  カテゴリー別分析
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart
                  data={categoryDistribution}
                  bars={[
                    { 
                      dataKey: 'count', 
                      fill: '#6366f1', 
                      name: 'エントリー数',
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
        </TabsContent>

        {/* Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: '成長パターンの発見',
                  insight: 'あなたの信念の明確度は一貫して向上しており、特にキャリア関連の信念において大きな成長が見られます。',
                  type: 'positive'
                },
                {
                  title: '注意すべき領域',
                  insight: '人間関係に関する信念で確信度の変動が見られます。この領域での振り返りを増やすことをお勧めします。',
                  type: 'warning'
                },
                {
                  title: '行動への転換',
                  insight: '明確度の高い信念から具体的な行動計画への転換率が70%と高く、実行力が向上しています。',
                  type: 'positive'
                },
                {
                  title: '継続性の向上',
                  insight: '月次での信念エントリー作成が安定しており、継続的な自己省察の習慣が確立されています。',
                  type: 'positive'
                }
              ].map((item, index) => (
                <Card key={index} className={`border-l-4 ${
                  item.type === 'positive' ? 'border-l-green-500' : 
                  item.type === 'warning' ? 'border-l-orange-500' : 'border-l-blue-500'
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        item.type === 'positive' ? 'bg-green-100' : 
                        item.type === 'warning' ? 'bg-orange-100' : 'bg-blue-100'
                      }`}>
                        <Lightbulb className={`h-5 w-5 ${
                          item.type === 'positive' ? 'text-green-600' : 
                          item.type === 'warning' ? 'text-orange-600' : 'text-blue-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium mb-2">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.insight}
                        </p>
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