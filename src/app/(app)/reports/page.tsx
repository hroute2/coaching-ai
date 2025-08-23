'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LineChart } from '@/components/charts/line-chart';
import { BarChart } from '@/components/charts/bar-chart';
import { 
  BarChart3,
  Download,
  Calendar as CalendarIcon,
  TrendingUp,
  Users,
  Target,
  FileText,
  Share2,
  Filter,
  RefreshCw,
  Eye,
  Mail,
  Printer
} from 'lucide-react';
import { generateMonthlyData, generateOutcomeData, personalKPIs } from '@/lib/data';

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState<Date | undefined>(new Date());
  const [reportType, setReportType] = useState('personal');
  const [period, setPeriod] = useState('monthly');
  const [activeTab, setActiveTab] = useState('overview');

  const monthlyData = generateMonthlyData();
  const outcomeData = generateOutcomeData();

  const reportTemplates = [
    {
      id: 'team-performance',
      name: 'チームパフォーマンス',
      description: 'チーム全体の生産性と満足度の分析',
      icon: '📊',
      lastGenerated: '2時間前',
      downloads: 23
    },
    {
      id: 'individual-progress',
      name: '個人進捗レポート',
      description: 'メンバー個人の成長と目標達成状況',
      icon: '👤',
      lastGenerated: '1日前',
      downloads: 15
    },
    {
      id: 'goal-analysis',
      name: '目標達成分析',
      description: '目標設定と達成率の詳細分析',
      icon: '🎯',
      lastGenerated: '3日前',
      downloads: 18
    },
    {
      id: 'wellbeing-survey',
      name: 'ウェルビーイング調査',
      description: 'チームの健康状態とストレス分析',
      icon: '💚',
      lastGenerated: '1週間前',
      downloads: 12
    }
  ];

  const quickStats = [
    { label: '今月のチェックイン', value: '145', change: '+12%', icon: '📅' },
    { label: '目標達成率', value: '87%', change: '+5%', icon: '🎯' },
    { label: '平均満足度', value: '8.2', change: '+0.3', icon: '😊' },
    { label: 'アクティブユーザー', value: '32', change: '0%', icon: '👥' }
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
          <h1 className="text-3xl font-bold tracking-tight">レポート</h1>
          <p className="text-muted-foreground mt-2">
            チームのパフォーマンスと進捗を分析・共有しましょう
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            フィルター
          </Button>
          <Button className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            レポート生成
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">概要</TabsTrigger>
          <TabsTrigger value="analytics">分析</TabsTrigger>
          <TabsTrigger value="templates">テンプレート</TabsTrigger>
          <TabsTrigger value="scheduled">定期レポート</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      今月のサマリー
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {quickStats.map((stat, index) => (
                        <div key={index} className="text-center space-y-2">
                          <div className="text-2xl">{stat.icon}</div>
                          <div className="text-2xl font-bold">{stat.value}</div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                          <Badge variant={stat.change.startsWith('+') ? 'default' : 'secondary'} className="text-xs">
                            {stat.change}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Chart Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      パフォーマンス推移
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

              {/* Report Templates */}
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
                        利用可能なレポート
                      </span>
                      <Button variant="ghost" size="sm">
                        すべて表示
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {reportTemplates.map((template, index) => (
                      <div 
                        key={template.id}
                        className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className="text-2xl">{template.icon}</div>
                          <div>
                            <h4 className="font-medium">{template.name}</h4>
                            <p className="text-sm text-muted-foreground">{template.description}</p>
                            <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <CalendarIcon className="h-3 w-3" />
                                {template.lastGenerated}
                              </span>
                              <span className="flex items-center gap-1">
                                <Download className="h-3 w-3" />
                                {template.downloads} DL
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Report Generator */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">クイックレポート</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">レポートタイプ</label>
                      <Select value={reportType} onValueChange={setReportType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="team">チーム全体</SelectItem>
                          <SelectItem value="individual">個人別</SelectItem>
                          <SelectItem value="department">部署別</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">期間</label>
                      <Select value={period} onValueChange={setPeriod}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weekly">週次</SelectItem>
                          <SelectItem value="monthly">月次</SelectItem>
                          <SelectItem value="quarterly">四半期</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button className="w-full">
                      <BarChart3 className="mr-2 h-4 w-4" />
                      レポート生成
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Calendar */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">期間選択</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      mode="single"
                      selected={dateRange}
                      onSelect={setDateRange}
                      className="rounded-md border-0"
                    />
                  </CardContent>
                </Card>
              </motion.div>

              {/* Export Options */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">エクスポート</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="mr-2 h-4 w-4" />
                      PDF形式
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Excel形式
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="mr-2 h-4 w-4" />
                      メール送信
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Printer className="mr-2 h-4 w-4" />
                      印刷
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  詳細分析
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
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
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reportTemplates.map((template, index) => (
                <Card key={template.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <div className="text-4xl">{template.icon}</div>
                      <div>
                        <h3 className="font-semibold">{template.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                      </div>
                      <div className="flex justify-center gap-2">
                        <Badge variant="outline">{template.downloads} DL</Badge>
                        <Badge variant="secondary">{template.lastGenerated}</Badge>
                      </div>
                      <Button className="w-full">
                        使用する
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        {/* Scheduled Tab */}
        <TabsContent value="scheduled" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5" />
                  定期レポート設定
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <CalendarIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="mb-4">定期レポートの設定はまだありません</p>
                  <Button>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    最初の定期レポートを設定
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}