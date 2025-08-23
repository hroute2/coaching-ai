'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MessageSquare,
  Search,
  Filter,
  Plus,
  Calendar,
  Clock,
  Target,
  Archive,
  Play,
  Pause,
  CheckCircle,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Share2,
  Star,
  TrendingUp
} from 'lucide-react';
import { mockChatThreads, generateThreadSummary, getChatStatistics } from '@/lib/coach';

export default function CoachThreadsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('all');

  const chatStats = getChatStatistics();

  const statusOptions = [
    { value: 'all', label: 'すべて' },
    { value: 'active', label: 'アクティブ' },
    { value: 'resolved', label: '解決済み' },
    { value: 'paused', label: '休止中' },
    { value: 'archived', label: 'アーカイブ' }
  ];

  const priorityOptions = [
    { value: 'all', label: 'すべて' },
    { value: 'urgent', label: '緊急' },
    { value: 'high', label: '高' },
    { value: 'medium', label: '中' },
    { value: 'low', label: '低' }
  ];

  const filteredThreads = mockChatThreads.filter(thread => {
    const matchesSearch = thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         thread.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         thread.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || thread.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || thread.priority === priorityFilter;
    const matchesTab = activeTab === 'all' || 
                      (activeTab === 'recent' && new Date(thread.lastMessageAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)) ||
                      (activeTab === 'starred' && thread.priority === 'high') ||
                      (activeTab === 'archived' && thread.status === 'archived');
    
    return matchesSearch && matchesStatus && matchesPriority && matchesTab;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Play className="h-4 w-4 text-green-500" />;
      case 'resolved': return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'paused': return <Pause className="h-4 w-4 text-orange-500" />;
      case 'archived': return <Archive className="h-4 w-4 text-gray-500" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'アクティブ';
      case 'resolved': return '解決済み';
      case 'paused': return '休止中';
      case 'archived': return 'アーカイブ';
      default: return '不明';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'resolved': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'paused': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'archived': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'urgent': return '緊急';
      case 'high': return '高';
      case 'medium': return '中';
      case 'low': return '低';
      default: return '普通';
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
            <MessageSquare className="h-8 w-8 text-primary" />
            チャットスレッド管理
          </h1>
          <p className="text-muted-foreground mt-2">
            すべてのコーチングセッションを一箇所で管理しましょう
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            詳細フィルター
          </Button>
          <Button className="flex items-center gap-2" asChild>
            <a href="/coach">
              <Plus className="h-4 w-4" />
              新しいチャット
            </a>
          </Button>
        </div>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              統計サマリー
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { label: '総スレッド数', value: chatStats.totalThreads, icon: '💬' },
                { label: 'アクティブ', value: chatStats.activeThreads, icon: '🟢' },
                { label: '総メッセージ', value: chatStats.totalMessages, icon: '💭' },
                { label: 'メッセージ/スレッド', value: chatStats.averageMessagesPerThread, icon: '📊' },
                { label: '応答時間', value: chatStats.responseTime, icon: '⚡' }
              ].map((stat, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className="text-2xl">{stat.icon}</div>
                  <div className="text-2xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="タイトル、説明、タグで検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {priorityOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">すべて</TabsTrigger>
          <TabsTrigger value="recent">最近</TabsTrigger>
          <TabsTrigger value="starred">重要</TabsTrigger>
          <TabsTrigger value="archived">アーカイブ</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredThreads.map((thread, index) => (
            <motion.div
              key={thread.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getStatusColor(thread.status)}>
                            {getStatusIcon(thread.status)}
                            <span className="ml-1">{getStatusText(thread.status)}</span>
                          </Badge>
                          <Badge className={getPriorityColor(thread.priority)}>
                            {getPriorityText(thread.priority)}
                          </Badge>
                          {thread.isPublic && (
                            <Badge variant="outline" className="text-xs">
                              公開
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors mb-2">
                          {thread.title}
                        </h3>
                        {thread.description && (
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {thread.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="sm" asChild>
                          <a href={`/coach?thread=${thread.id}`}>
                            <Eye className="h-4 w-4" />
                          </a>
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {thread.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Summary */}
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <p className="text-sm">
                        <span className="font-medium">要約:</span> {generateThreadSummary(thread.id)}
                      </p>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">
                          {thread.messageCount}
                        </div>
                        <div className="text-xs text-muted-foreground">メッセージ</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600">
                          {Math.floor(Math.random() * 30) + 10}
                        </div>
                        <div className="text-xs text-muted-foreground">日数</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-600">
                          {thread.aiPersonality === 'collaborative' ? '協調的' :
                           thread.aiPersonality === 'empathetic' ? '共感的' :
                           thread.aiPersonality === 'challenging' ? '挑戦的' : '事実的'}
                        </div>
                        <div className="text-xs text-muted-foreground">AIタイプ</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star className="h-4 w-4 fill-current text-yellow-500" />
                          <span className="text-lg font-bold text-orange-600">
                            {(Math.random() * 2 + 3).toFixed(1)}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground">満足度</div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          開始: {thread.createdAt.toLocaleDateString('ja-JP')}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          更新: {thread.lastMessageAt.toLocaleDateString('ja-JP')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {thread.linkedBeliefId && (
                          <Badge variant="outline" className="text-xs">
                            <Target className="h-2 w-2 mr-1" />
                            信念連携
                          </Badge>
                        )}
                        {thread.linkedCheckInId && (
                          <Badge variant="outline" className="text-xs">
                            チェックイン連携
                          </Badge>
                        )}
                        <Button variant="ghost" size="sm" asChild>
                          <a href={`/coach?thread=${thread.id}`}>
                            チャットを開く
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          {filteredThreads.slice(0, 5).map((thread, index) => (
            <motion.div
              key={thread.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-all duration-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{thread.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        最終更新: {thread.lastMessageAt.toLocaleDateString('ja-JP')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(thread.status)} variant="outline">
                        {getStatusText(thread.status)}
                      </Badge>
                      <Button variant="ghost" size="sm" asChild>
                        <a href={`/coach?thread=${thread.id}`}>
                          <MessageSquare className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="starred" className="space-y-4">
          {filteredThreads.filter(t => t.priority === 'high' || t.priority === 'urgent').map((thread, index) => (
            <motion.div
              key={thread.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-all duration-200 border-orange-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <Badge className={getPriorityColor(thread.priority)}>
                      {getPriorityText(thread.priority)}
                    </Badge>
                  </div>
                  <h4 className="font-medium">{thread.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {thread.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="archived" className="space-y-4">
          {filteredThreads.filter(t => t.status === 'archived').map((thread, index) => (
            <motion.div
              key={thread.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-all duration-200 opacity-75">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{thread.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        アーカイブ日: {thread.updatedAt.toLocaleDateString('ja-JP')}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      復元
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}