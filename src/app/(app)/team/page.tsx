'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sparkline } from '@/components/charts/sparkline';
import { 
  Users,
  Search,
  Plus,
  Filter,
  TrendingUp,
  Target,
  Calendar,
  MessageSquare,
  Star,
  Clock,
  Activity,
  BarChart3,
  UserPlus,
  Mail,
  Phone,
  MapPin,
  Award,
  Zap
} from 'lucide-react';
import { mockUsers, mockTeamKPIs, generateSparklineData } from '@/lib/data';

export default function TeamPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  // Enhanced team members with performance data
  const enhancedTeamMembers = mockUsers.map(user => ({
    ...user,
    performance: {
      productivity: Math.floor(Math.random() * 3) + 8, // 8-10
      satisfaction: Math.floor(Math.random() * 3) + 7, // 7-9
      checkInStreak: Math.floor(Math.random() * 20) + 10,
      goalsCompleted: Math.floor(Math.random() * 15) + 20,
      sparklineData: generateSparklineData(14)
    },
    status: ['active', 'busy', 'away'][Math.floor(Math.random() * 3)] as 'active' | 'busy' | 'away',
    location: ['東京', '大阪', 'リモート'][Math.floor(Math.random() * 3)],
    skills: [
      ['React', 'TypeScript', 'Node.js'],
      ['Python', 'Django', 'PostgreSQL'], 
      ['Vue.js', 'JavaScript', 'MongoDB'],
      ['Java', 'Spring', 'MySQL']
    ][Math.floor(Math.random() * 4)]
  }));

  const teamStats = {
    totalMembers: enhancedTeamMembers.length,
    activeMembers: enhancedTeamMembers.filter(m => m.status === 'active').length,
    avgSatisfaction: 8.2,
    avgProductivity: 8.6,
    totalCheckIns: 145,
    goalsAchieved: 89
  };

  const recentTeamActivity = [
    { user: 'スズキ ユウタ', action: 'チェックイン完了', time: '30分前', type: 'checkin' },
    { user: 'ヤマダ ハナ', action: '目標を達成', time: '1時間前', type: 'goal' },
    { user: 'サトウ ケン', action: 'ナレッジ記事を投稿', time: '2時間前', type: 'knowledge' },
    { user: 'タナカ アキラ', action: '振り返りを完了', time: '3時間前', type: 'review' }
  ];

  const topPerformers = enhancedTeamMembers
    .sort((a, b) => b.performance.productivity - a.performance.productivity)
    .slice(0, 3);

  const filteredMembers = enhancedTeamMembers.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'away': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'アクティブ';
      case 'busy': return '多忙';
      case 'away': return '離席中';
      default: return '不明';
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
          <h1 className="text-3xl font-bold tracking-tight">チーム</h1>
          <p className="text-muted-foreground mt-2">
            チームのパフォーマンスと活動を一覧できます
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            フィルター
          </Button>
          <Button className="flex items-center gap-2">
            <UserPlus className="h-4 w-4" />
            メンバーを招待
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">概要</TabsTrigger>
          <TabsTrigger value="members">メンバー</TabsTrigger>
          <TabsTrigger value="performance">パフォーマンス</TabsTrigger>
          <TabsTrigger value="activity">アクティビティ</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Team Stats */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      チーム統計
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'メンバー', value: teamStats.totalMembers, icon: '👥', color: 'text-blue-600' },
                        { label: 'アクティブ', value: teamStats.activeMembers, icon: '🟢', color: 'text-green-600' },
                        { label: '平均満足度', value: teamStats.avgSatisfaction.toFixed(1), icon: '😊', color: 'text-orange-600' },
                        { label: '平均生産性', value: teamStats.avgProductivity.toFixed(1), icon: '⚡', color: 'text-purple-600' }
                      ].map((stat, index) => (
                        <div key={index} className="text-center space-y-2">
                          <div className="text-2xl">{stat.icon}</div>
                          <div className={`text-2xl font-bold ${stat.color}`}>
                            {stat.value}
                          </div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Top Performers */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      今週のトップパフォーマー
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {topPerformers.map((member, index) => (
                      <div key={member.id} className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-sm">
                          {index + 1}
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>
                            {member.name.split(' ')[0][0]}{member.name.split(' ')[1]?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-medium">{member.name}</h4>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-green-600">
                            生産性: {member.performance.productivity}/10
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {member.performance.checkInStreak}日連続
                          </div>
                        </div>
                        <Sparkline 
                          data={member.performance.sparklineData}
                          width={60}
                          height={20}
                          color="#22c55e"
                          showArea={false}
                          strokeWidth={2}
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Team KPIs */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      チームKPI
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockTeamKPIs.slice(0, 3).map((kpi, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{kpi.metric}</span>
                          <span className={`font-bold ${
                            kpi.trend === 'up' ? 'text-green-600' : 
                            kpi.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {kpi.current}{kpi.metric.includes('満足度') ? '' : '%'}
                          </span>
                        </div>
                        <Progress value={(kpi.current / kpi.target) * 100} className="h-2" />
                        <div className="text-xs text-muted-foreground">
                          目標: {kpi.target}{kpi.metric.includes('満足度') ? '' : '%'}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Activity className="h-4 w-4" />
                      最近の活動
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recentTeamActivity.map((activity, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.type === 'checkin' ? 'bg-blue-500' :
                          activity.type === 'goal' ? 'bg-green-500' :
                          activity.type === 'knowledge' ? 'bg-purple-500' : 'bg-orange-500'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm">
                            <span className="font-medium">{activity.user}</span>
                            <span className="mx-1 text-muted-foreground">{activity.action}</span>
                          </p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </TabsContent>

        {/* Members Tab */}
        <TabsContent value="members" className="space-y-6">
          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="メンバーを名前、役職、部署で検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </motion.div>

          {/* Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback className="text-lg">
                              {member.name.split(' ')[0][0]}{member.name.split(' ')[1]?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(member.status)}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold">{member.name}</h3>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {getStatusText(member.status)}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {member.location}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {member.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">
                            {member.performance.productivity}
                          </div>
                          <div className="text-xs text-muted-foreground">生産性</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-600">
                            {member.performance.checkInStreak}
                          </div>
                          <div className="text-xs text-muted-foreground">連続日数</div>
                        </div>
                      </div>

                      <div className="pt-2 border-t">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">2週間の活動</span>
                          <Sparkline 
                            data={member.performance.sparklineData}
                            width={80}
                            height={20}
                            color="#6366f1"
                            showArea={false}
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between mt-4 pt-4 border-t">
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        チャット
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Calendar className="h-4 w-4 mr-2" />
                        1on1
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  チームパフォーマンス分析
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="mb-4">詳細なパフォーマンス分析データを準備中です</p>
                  <Button variant="outline">
                    <Zap className="mr-2 h-4 w-4" />
                    分析を開始
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  チーム活動ログ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTeamActivity.concat([
                    { user: 'ワタナベ リナ', action: 'ナレッジ記事を更新', time: '4時間前', type: 'knowledge' },
                    { user: 'イトウ マサキ', action: '週次振り返りを完了', time: '5時間前', type: 'review' },
                    { user: 'コバヤシ エミ', action: 'チェックイン完了', time: '6時間前', type: 'checkin' }
                  ]).map((activity, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                      <div className={`w-3 h-3 rounded-full ${
                        activity.type === 'checkin' ? 'bg-blue-500' :
                        activity.type === 'goal' ? 'bg-green-500' :
                        activity.type === 'knowledge' ? 'bg-purple-500' : 'bg-orange-500'
                      }`} />
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {activity.user.split(' ')[0][0]}{activity.user.split(' ')[1]?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.user}</span>が
                          <span className="mx-1">{activity.action}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {activity.type === 'checkin' ? 'チェックイン' :
                         activity.type === 'goal' ? '目標' :
                         activity.type === 'knowledge' ? 'ナレッジ' : '振り返り'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}