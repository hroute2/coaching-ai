'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Lightbulb,
  Search,
  Filter,
  Heart,
  BookOpen,
  Play,
  Clock,
  Star,
  Eye,
  Share2,
  Bookmark,
  RefreshCw,
  Quote,
  Dumbbell,
  BookMarked
} from 'lucide-react';
import { mockInspirationContent, type BeliefInspiration } from '@/lib/belief';

export default function BeliefInspirePage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'すべて', count: mockInspirationContent.length },
    { id: 'self-growth', name: '自己成長', count: mockInspirationContent.filter(c => c.category === '自己成長').length },
    { id: 'mindset', name: 'マインドセット', count: mockInspirationContent.filter(c => c.category === 'マインドセット').length },
    { id: 'leadership', name: 'リーダーシップ', count: mockInspirationContent.filter(c => c.category === 'リーダーシップ').length },
    { id: 'resilience', name: 'レジリエンス', count: mockInspirationContent.filter(c => c.category === 'レジリエンス').length }
  ];

  const filteredContent = mockInspirationContent.filter(content => {
    const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         content.before.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         content.after.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || content.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'quote': return <Quote className="h-5 w-5" />;
      case 'exercise': return <Dumbbell className="h-5 w-5" />;
      case 'article': return <BookMarked className="h-5 w-5" />;
      default: return <Lightbulb className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'quote': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'exercise': return 'bg-green-100 text-green-800 border-green-200';
      case 'article': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'quote': return '名言';
      case 'exercise': return 'エクササイズ';
      case 'article': return '記事';
      default: return 'コンテンツ';
    }
  };

  const featuredContent = mockInspirationContent
    .filter(c => c.likes >= 40)
    .slice(0, 3);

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
            <Lightbulb className="h-8 w-8 text-primary" />
            インスピレーション
          </h1>
          <p className="text-muted-foreground mt-2">
            信念を深め、成長を促すコンテンツを探索しましょう
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            更新
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            フィルター
          </Button>
        </div>
      </motion.div>

      {/* Featured Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              注目のコンテンツ
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredContent.map((content, index) => (
                <div key={content.id} className="p-4 rounded-lg border bg-gradient-to-br from-primary/5 to-transparent hover:shadow-lg transition-all duration-200 cursor-pointer">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                        <BookMarked className="h-3 w-3" />
                        <span className="ml-1">信念転換</span>
                      </Badge>
                      <div className="flex items-center gap-1 text-red-500">
                        <Heart className="h-3 w-3 fill-current" />
                        <span className="text-xs">{content.likes}</span>
                      </div>
                    </div>
                    <h4 className="font-semibold text-sm">{content.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-3">
                      {content.before} → {content.after}
                    </p>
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
            placeholder="タイトル、内容、タグで検索..."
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

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">すべて</TabsTrigger>
          <TabsTrigger value="quote">名言</TabsTrigger>
          <TabsTrigger value="exercise">エクササイズ</TabsTrigger>
          <TabsTrigger value="article">記事</TabsTrigger>
        </TabsList>

        {/* All Content */}
        <TabsContent value="all" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContent.map((content, index) => (
              <motion.div
                key={content.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                          <BookMarked className="h-3 w-3" />
                          <span className="ml-1">信念転換</span>
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <Bookmark className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-2">
                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                          {content.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-4">
                          {content.before} → {content.after}
                        </p>
                      </div>

                      {/* Category */}
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs">
                          {content.category}
                        </Badge>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {content.likes}
                          </span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {content.category}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Quote Tab */}
        <TabsContent value="quote" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredContent.slice(0, 6).map((quote, index) => (
              <motion.div
                key={quote.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-all duration-200">
                  <CardContent className="p-8">
                    <div className="space-y-4">
                      <Quote className="h-8 w-8 text-purple-500 opacity-50" />
                      <blockquote className="text-lg italic leading-relaxed">
                        "{quote.before} → {quote.after}"
                      </blockquote>
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Bookmark className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {quote.category}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Exercise Tab */}
        <TabsContent value="exercise" className="space-y-6">
          <div className="space-y-4">
            {filteredContent.slice(0, 4).map((exercise, index) => (
              <motion.div
                key={exercise.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                        <Dumbbell className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold">{exercise.title}</h3>
                            <Badge variant="outline" className="mt-1">
                              {exercise.category}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-muted-foreground">
                          {exercise.before} → {exercise.after}
                        </p>
                        <div className="flex items-center gap-4">
                          <Button>
                            <Play className="h-4 w-4 mr-2" />
                            開始
                          </Button>
                          <Button variant="outline">
                            <BookOpen className="h-4 w-4 mr-2" />
                            詳細
                          </Button>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Heart className="h-4 w-4 fill-current text-red-500" />
                            {exercise.likes}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Article Tab */}
        <TabsContent value="article" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredContent.slice(0, 6).map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <BookMarked className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold group-hover:text-primary transition-colors mb-2">
                          {article.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {article.before} → {article.after}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3 fill-current text-red-500" />
                            {article.likes}
                          </span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {article.category}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}