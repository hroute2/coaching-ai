'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { 
  Search,
  BookOpen,
  Plus,
  Filter,
  TrendingUp,
  Eye,
  MessageSquare,
  Star,
  Calendar,
  Clock,
  Tag,
  ArrowUpRight,
  FileText,
  Video,
  Link2,
  Users,
  ThumbsUp,
  Share2,
  Bookmark
} from 'lucide-react';
import { mockKnowledgeItems, currentUser } from '@/lib/data';

export default function KnowledgePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('browse');

  // Enhanced knowledge items with additional metadata
  const enhancedKnowledgeItems = mockKnowledgeItems.map(item => ({
    ...item,
    likes: Math.floor(Math.random() * 50) + 10,
    comments: Math.floor(Math.random() * 20) + 2,
    bookmarks: Math.floor(Math.random() * 30) + 5,
    type: ['guide', 'template', 'best-practice', 'tutorial'][Math.floor(Math.random() * 4)] as 'guide' | 'template' | 'best-practice' | 'tutorial',
    readTime: `${Math.floor(Math.random() * 10) + 2}分`,
    lastUpdated: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000)
  }));

  const categories = [
    { id: 'all', name: 'すべて', count: enhancedKnowledgeItems.length },
    { id: 'guide', name: 'ガイド', count: enhancedKnowledgeItems.filter(item => item.type === 'guide').length },
    { id: 'template', name: 'テンプレート', count: enhancedKnowledgeItems.filter(item => item.type === 'template').length },
    { id: 'best-practice', name: 'ベストプラクティス', count: enhancedKnowledgeItems.filter(item => item.type === 'best-practice').length },
    { id: 'tutorial', name: 'チュートリアル', count: enhancedKnowledgeItems.filter(item => item.type === 'tutorial').length }
  ];

  const popularTags = [
    { name: 'プロジェクト管理', count: 12 },
    { name: 'チーム', count: 8 },
    { name: 'コードレビュー', count: 6 },
    { name: 'テスト', count: 5 },
    { name: '効率化', count: 9 },
    { name: 'ベストプラクティス', count: 7 }
  ];

  const recentActivity = [
    { user: 'スズキ ユウタ', action: '新しい記事を投稿', item: 'React Hook の効率的な使い方', time: '2時間前' },
    { user: 'ヤマダ ハナ', action: 'コメントを追加', item: 'プロジェクト管理のベストプラクティス', time: '4時間前' },
    { user: 'サトウ ケン', action: '記事を更新', item: 'コードレビューのチェックリスト', time: '1日前' }
  ];

  const filteredItems = enhancedKnowledgeItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'guide': return <BookOpen className="h-4 w-4" />;
      case 'template': return <FileText className="h-4 w-4" />;
      case 'tutorial': return <Video className="h-4 w-4" />;
      default: return <Link2 className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'guide': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'template': return 'bg-green-100 text-green-800 border-green-200';
      case 'tutorial': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-orange-100 text-orange-800 border-orange-200';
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
          <h1 className="text-3xl font-bold tracking-tight">ナレッジベース</h1>
          <p className="text-muted-foreground mt-2">
            チームの知識とベストプラクティスを共有しましょう
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            フィルター
          </Button>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            記事を投稿
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="browse">ブラウズ</TabsTrigger>
          <TabsTrigger value="trending">トレンド</TabsTrigger>
          <TabsTrigger value="my-content">マイコンテンツ</TabsTrigger>
          <TabsTrigger value="activity">アクティビティ</TabsTrigger>
        </TabsList>

        {/* Browse Tab */}
        <TabsContent value="browse" className="space-y-6">
          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="記事、タグ、作成者で検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="whitespace-nowrap"
                >
                  {category.name} ({category.count})
                </Button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-4">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge 
                              variant="outline" 
                              className={`flex items-center gap-1 ${getTypeColor(item.type)}`}
                            >
                              {getTypeIcon(item.type)}
                              {item.type === 'guide' ? 'ガイド' : 
                               item.type === 'template' ? 'テンプレート' :
                               item.type === 'tutorial' ? 'チュートリアル' : 'ベストプラクティス'}
                            </Badge>
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {item.readTime}
                            </Badge>
                          </div>
                          <h3 className="text-lg font-semibold group-hover:text-primary transition-colors mb-2">
                            {item.title}
                          </h3>
                          <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                            {item.content}
                          </p>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {item.tags.slice(0, 3).map((tag, tagIndex) => (
                              <Badge key={tagIndex} variant="outline" className="text-xs">
                                <Tag className="h-2 w-2 mr-1" />
                                {tag}
                              </Badge>
                            ))}
                            {item.tags.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{item.tags.length - 3}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="sm">
                            <ArrowUpRight className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex items-center gap-1"
                            asChild
                          >
                            <a href={`/coach/templates?prefill=${encodeURIComponent(item.title)}&content=${encodeURIComponent(item.content)}&tags=${encodeURIComponent(item.tags.join(','))}&type=${item.type}&context=knowledge`}>
                              <MessageSquare className="h-3 w-3" />
                              テンプレート化
                            </a>
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">
                                {item.author.split(' ')[0][0]}{item.author.split(' ')[1]?.[0]}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm font-medium">{item.author}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {item.lastUpdated.toLocaleDateString('ja-JP')}
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {item.viewCount}
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            {item.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageSquare className="h-4 w-4" />
                            {item.comments}
                          </div>
                          <Button variant="ghost" size="sm" className="p-1">
                            <Bookmark className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="p-1">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Popular Tags */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Tag className="h-4 w-4" />
                      人気のタグ
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {popularTags.map((tag, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          className="text-xs h-8"
                          onClick={() => setSearchQuery(tag.name)}
                        >
                          {tag.name} ({tag.count})
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      最近の活動
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {activity.user.split(' ')[0][0]}{activity.user.split(' ')[1]?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{activity.user}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {activity.action}: <span className="font-medium">{activity.item}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </TabsContent>

        {/* Trending Tab */}
        <TabsContent value="trending" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  今週のトレンド記事
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {enhancedKnowledgeItems
                    .sort((a, b) => b.viewCount - a.viewCount)
                    .slice(0, 5)
                    .map((item, index) => (
                      <div key={item.id} className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{item.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {item.viewCount}
                            </span>
                            <span className="flex items-center gap-1">
                              <ThumbsUp className="h-3 w-3" />
                              {item.likes}
                            </span>
                            <span>{item.author}</span>
                          </div>
                        </div>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* My Content Tab */}
        <TabsContent value="my-content" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>マイコンテンツ</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="mb-4">まだ投稿した記事がありません</p>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    最初の記事を投稿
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
                  <Users className="h-5 w-5" />
                  チーム活動
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {recentActivity.concat([
                    { user: 'タナカ アキラ', action: '記事にいいね', item: 'TypeScript の型安全性', time: '2日前' },
                    { user: 'ワタナベ リナ', action: '新しい記事を投稿', item: 'デザインシステムの構築方法', time: '3日前' }
                  ]).map((activity, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 rounded-lg border">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {activity.user.split(' ')[0][0]}{activity.user.split(' ')[1]?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.user}</span>が
                          <span className="mx-1">{activity.action}</span>
                          <span className="font-medium text-primary cursor-pointer hover:underline">
                            {activity.item}
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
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