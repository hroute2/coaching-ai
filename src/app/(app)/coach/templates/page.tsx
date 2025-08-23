'use client';

import { useState } from 'react';
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  FileText,
  Search,
  Filter,
  Plus,
  Star,
  Eye,
  Edit,
  Copy,
  Trash2,
  Download,
  Share2,
  BookOpen,
  Lightbulb,
  Target,
  Users,
  MessageSquare,
  Clock
} from 'lucide-react';
import { mockCoachingTemplates } from '@/lib/coach';

export default function CoachTemplatesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('browse');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<typeof mockCoachingTemplates[0] | null>(null);

  // Handle prefilled content from knowledge base
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const prefill = params.get('prefill');
      const content = params.get('content');
      const tags = params.get('tags');
      const type = params.get('type');
      const context = params.get('context');

      if (prefill && context === 'knowledge') {
        setNewTemplate(prev => ({
          ...prev,
          title: decodeURIComponent(prefill),
          description: content ? `ナレッジベースから作成: ${decodeURIComponent(content).slice(0, 100)}...` : '',
          template: content ? 
            `# ${decodeURIComponent(prefill)}\n\n## 概要\n${decodeURIComponent(content)}\n\n## コーチング質問\n1. この内容について、どの部分が最も重要だと思いますか？\n2. これをあなたの状況にどのように適用できそうですか？\n3. 実際に行動に移すとしたら、最初の一歩は何でしょうか？\n\n## 深掘り質問\n- なぜそう思うのですか？\n- 他にはどのような選択肢がありそうでしょうか？\n- この経験から何を学べそうでしょうか？` :
            '',
          tags: tags ? decodeURIComponent(tags).split(',').map(tag => tag.trim()) : []
        }));
        setIsCreateDialogOpen(true);
      }
    }
  }, []);

  // New template form state
  const [newTemplate, setNewTemplate] = useState({
    title: '',
    description: '',
    category: 'how_questions',
    template: '',
    tags: [] as string[]
  });

  const categories = [
    { value: 'all', label: 'すべて', count: mockCoachingTemplates.length },
    { value: 'how_questions', label: 'HOW質問', count: mockCoachingTemplates.filter(t => t.category === 'how_questions').length },
    { value: 'review', label: '振り返り', count: mockCoachingTemplates.filter(t => t.category === 'review').length },
    { value: 'one_on_one', label: '1on1', count: mockCoachingTemplates.filter(t => t.category === 'one_on_one').length },
    { value: 'obstacle_breakthrough', label: '障害突破', count: mockCoachingTemplates.filter(t => t.category === 'obstacle_breakthrough').length },
    { value: 'reflection_to_learning', label: '学習促進', count: mockCoachingTemplates.filter(t => t.category === 'reflection_to_learning').length }
  ];

  const filteredTemplates = mockCoachingTemplates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || template.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'how_questions': return <Lightbulb className="h-4 w-4" />;
      case 'review': return <BookOpen className="h-4 w-4" />;
      case 'one_on_one': return <Users className="h-4 w-4" />;
      case 'obstacle_breakthrough': return <Target className="h-4 w-4" />;
      case 'reflection_to_learning': return <MessageSquare className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'how_questions': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'review': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'one_on_one': return 'bg-green-100 text-green-800 border-green-200';
      case 'obstacle_breakthrough': return 'bg-red-100 text-red-800 border-red-200';
      case 'reflection_to_learning': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryName = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      'how_questions': 'HOW質問',
      'review': '振り返り',
      'one_on_one': '1on1',
      'obstacle_breakthrough': '障害突破',
      'reflection_to_learning': '学習促進'
    };
    return categoryMap[category] || category;
  };

  const handleUseTemplate = (template: typeof mockCoachingTemplates[0]) => {
    // Copy template to clipboard or navigate to chat with template
    navigator.clipboard.writeText(template.template);
    // Could also navigate to chat with pre-filled template
  };

  const popularTemplates = mockCoachingTemplates
    .sort((a, b) => b.usageCount - a.usageCount)
    .slice(0, 3);

  const recentTemplates = mockCoachingTemplates
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 4);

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
            <FileText className="h-8 w-8 text-primary" />
            コーチングテンプレート
          </h1>
          <p className="text-muted-foreground mt-2">
            効果的なコーチング質問とフレームワークを活用しましょう
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            フィルター
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                新しいテンプレート
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>新しいテンプレートを作成</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">タイトル</Label>
                    <Input
                      id="title"
                      value={newTemplate.title}
                      onChange={(e) => setNewTemplate({ ...newTemplate, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">カテゴリー</Label>
                    <Select value={newTemplate.category} onValueChange={(value) => setNewTemplate({ ...newTemplate, category: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="how_questions">HOW質問</SelectItem>
                        <SelectItem value="review">振り返り</SelectItem>
                        <SelectItem value="one_on_one">1on1</SelectItem>
                        <SelectItem value="obstacle_breakthrough">障害突破</SelectItem>
                        <SelectItem value="reflection_to_learning">学習促進</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">説明</Label>
                  <Textarea
                    id="description"
                    value={newTemplate.description}
                    onChange={(e) => setNewTemplate({ ...newTemplate, description: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="template">テンプレート内容</Label>
                  <Textarea
                    id="template"
                    value={newTemplate.template}
                    onChange={(e) => setNewTemplate({ ...newTemplate, template: e.target.value })}
                    className="min-h-[200px] font-mono text-sm"
                    placeholder="テンプレートの内容を入力してください。{変数}の形式で動的な部分を指定できます。"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    キャンセル
                  </Button>
                  <Button onClick={() => setIsCreateDialogOpen(false)}>
                    作成
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="browse">テンプレート一覧</TabsTrigger>
          <TabsTrigger value="popular">人気</TabsTrigger>
          <TabsTrigger value="my-templates">マイテンプレート</TabsTrigger>
          <TabsTrigger value="create">作成</TabsTrigger>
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
                placeholder="テンプレートを検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={categoryFilter === category.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCategoryFilter(category.value)}
                  className="whitespace-nowrap"
                >
                  {category.label} ({category.count})
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <Badge className={getCategoryColor(template.category)}>
                          {getCategoryIcon(template.category)}
                          <span className="ml-1">{getCategoryName(template.category)}</span>
                        </Badge>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="sm" onClick={() => setSelectedTemplate(template)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleUseTemplate(template)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-2">
                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                          {template.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {template.description}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {template.tags.slice(0, 3).map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {template.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{template.tags.length - 3}
                          </Badge>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {template.usageCount}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {template.createdAt.toLocaleDateString('ja-JP')}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            size="sm"
                            onClick={() => handleUseTemplate(template)}
                          >
                            使用
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Popular Tab */}
        <TabsContent value="popular" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  最も使用されているテンプレート
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {popularTemplates.map((template, index) => (
                  <div key={template.id} className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{template.title}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {template.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <Badge className={getCategoryColor(template.category)} variant="outline">
                        {getCategoryName(template.category)}
                      </Badge>
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {template.usageCount}
                      </span>
                      <Button size="sm" onClick={() => handleUseTemplate(template)}>
                        使用
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* My Templates Tab */}
        <TabsContent value="my-templates" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>マイテンプレート</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="mb-4">まだカスタムテンプレートがありません</p>
                  <Button onClick={() => setActiveTab('create')}>
                    <Plus className="mr-2 h-4 w-4" />
                    最初のテンプレートを作成
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Create Tab */}
        <TabsContent value="create" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Template Builder */}
              <Card>
                <CardHeader>
                  <CardTitle>テンプレート作成</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">タイトル</Label>
                    <Input id="title" placeholder="テンプレートのタイトル" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">カテゴリー</Label>
                    <Select defaultValue="how_questions">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="how_questions">HOW質問</SelectItem>
                        <SelectItem value="review">振り返り</SelectItem>
                        <SelectItem value="one_on_one">1on1</SelectItem>
                        <SelectItem value="obstacle_breakthrough">障害突破</SelectItem>
                        <SelectItem value="reflection_to_learning">学習促進</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">説明</Label>
                    <Textarea id="description" placeholder="テンプレートの使用目的や効果について" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="template-content">テンプレート内容</Label>
                    <Textarea
                      id="template-content"
                      className="min-h-[200px] font-mono text-sm"
                      placeholder="テンプレートの内容を入力してください..."
                    />
                  </div>
                  <Button className="w-full">
                    テンプレートを保存
                  </Button>
                </CardContent>
              </Card>

              {/* Templates Guide */}
              <Card>
                <CardHeader>
                  <CardTitle>テンプレート作成ガイド</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <h4 className="font-medium">効果的なテンプレートのコツ</h4>
                    <ul className="text-sm space-y-2 text-muted-foreground">
                      <li>• 具体的で行動指向の質問を含める</li>
                      <li>• {'{変数}'} を使って動的な内容を指定</li>
                      <li>• 段階的に深掘りする構造にする</li>
                      <li>• 相手の感情にも配慮した質問を加える</li>
                      <li>• 最後に次のアクションを促す</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">よく使われる変数</h4>
                    <div className="text-sm space-y-1 text-muted-foreground">
                      <div><code>{'{name}'}</code> - 相手の名前</div>
                      <div><code>{'{situation}'}</code> - 現在の状況</div>
                      <div><code>{'{goal}'}</code> - 目標</div>
                      <div><code>{'{challenge}'}</code> - 課題</div>
                      <div><code>{'{timeline}'}</code> - 期限</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">最近のテンプレート</h4>
                    <div className="space-y-2">
                      {recentTemplates.map((template) => (
                        <div key={template.id} className="p-2 rounded border">
                          <div className="text-sm font-medium">{template.title}</div>
                          <div className="text-xs text-muted-foreground">
                            {getCategoryName(template.category)} • {template.usageCount}回使用
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>

      {/* Template Preview Dialog */}
      {selectedTemplate && (
        <Dialog open={!!selectedTemplate} onOpenChange={() => setSelectedTemplate(null)}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {getCategoryIcon(selectedTemplate.category)}
                {selectedTemplate.title}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge className={getCategoryColor(selectedTemplate.category)}>
                  {getCategoryName(selectedTemplate.category)}
                </Badge>
                <Badge variant="outline">
                  {selectedTemplate.usageCount}回使用
                </Badge>
                <Badge variant="outline">
                  {selectedTemplate.author}
                </Badge>
              </div>
              <p className="text-muted-foreground">{selectedTemplate.description}</p>
              <div className="p-4 bg-muted/30 rounded-lg">
                <pre className="text-sm whitespace-pre-wrap font-mono">
                  {selectedTemplate.template}
                </pre>
              </div>
              <div className="flex flex-wrap gap-1">
                {selectedTemplate.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleUseTemplate(selectedTemplate)}>
                  <Copy className="mr-2 h-4 w-4" />
                  テンプレートをコピー
                </Button>
                <Button variant="outline">
                  <Share2 className="mr-2 h-4 w-4" />
                  共有
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}