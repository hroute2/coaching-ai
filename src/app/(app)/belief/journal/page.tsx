'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { 
  BookOpen,
  Plus,
  Search,
  Filter,
  Calendar,
  Target,
  Edit,
  Trash2,
  Save,
  ArrowRight,
  Clock,
  Star,
  TrendingUp,
  Eye,
  MessageSquare
} from 'lucide-react';
import { mockBeliefEntries, type BeliefEntry } from '@/lib/belief';

export default function BeliefJournalPage() {
  const [activeTab, setActiveTab] = useState('entries');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isCreating, setIsCreating] = useState(false);
  
  // New entry form state
  const [newEntry, setNewEntry] = useState({
    belief: '',
    category: '',
    evidence: [''],
    challenges: [''],
    clarityLevel: [7],
    confidenceLevel: [7],
    actionPlan: '',
    reflection: ''
  });

  const categories = [
    { id: 'all', name: 'すべて', count: mockBeliefEntries.length },
    { id: 'career', name: 'キャリア', count: mockBeliefEntries.filter(e => e.tags.includes('仕事')).length },
    { id: 'relationships', name: '人間関係', count: mockBeliefEntries.filter(e => e.tags.includes('人間関係')).length },
    { id: 'personal', name: '個人成長', count: mockBeliefEntries.filter(e => e.tags.includes('成長')).length },
    { id: 'values', name: '価値観', count: mockBeliefEntries.filter(e => e.tags.includes('価値観')).length }
  ];

  const filteredEntries = mockBeliefEntries.filter(entry => {
    const matchesSearch = entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.beforeBelief.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.afterBelief.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || 
      (selectedCategory === 'career' && entry.tags.includes('仕事')) ||
      (selectedCategory === 'relationships' && entry.tags.includes('人間関係')) ||
      (selectedCategory === 'personal' && entry.tags.includes('成長')) ||
      (selectedCategory === 'values' && entry.tags.includes('価値観'));
    return matchesSearch && matchesCategory;
  });

  const addEvidence = () => {
    setNewEntry(prev => ({
      ...prev,
      evidence: [...prev.evidence, '']
    }));
  };

  const addChallenge = () => {
    setNewEntry(prev => ({
      ...prev,
      challenges: [...prev.challenges, '']
    }));
  };

  const updateEvidence = (index: number, value: string) => {
    setNewEntry(prev => ({
      ...prev,
      evidence: prev.evidence.map((item, i) => i === index ? value : item)
    }));
  };

  const updateChallenge = (index: number, value: string) => {
    setNewEntry(prev => ({
      ...prev,
      challenges: prev.challenges.map((item, i) => i === index ? value : item)
    }));
  };

  const handleSaveEntry = () => {
    // Save logic here
    console.log('Saving entry:', newEntry);
    setIsCreating(false);
    // Reset form
    setNewEntry({
      belief: '',
      category: '',
      evidence: [''],
      challenges: [''],
      clarityLevel: [7],
      confidenceLevel: [7],
      actionPlan: '',
      reflection: ''
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'evolving': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'challenged': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'archived': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'アクティブ';
      case 'evolving': return '変化中';
      case 'challenged': return '疑問あり';
      case 'archived': return 'アーカイブ';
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
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" />
            信念ジャーナル
          </h1>
          <p className="text-muted-foreground mt-2">
            あなたの信念を記録し、その変化を追跡しましょう
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            フィルター
          </Button>
          <Button onClick={() => setIsCreating(true)} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            新しいエントリー
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="entries">エントリー一覧</TabsTrigger>
          <TabsTrigger value="create">新規作成</TabsTrigger>
          <TabsTrigger value="analytics">分析</TabsTrigger>
        </TabsList>

        {/* Entries Tab */}
        <TabsContent value="entries" className="space-y-6">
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
                placeholder="信念や証拠で検索..."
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

          {/* Entries List */}
          <div className="space-y-4">
            {filteredEntries.map((entry, index) => (
              <motion.div
                key={entry.id}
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
                            <Badge variant="outline">{entry.tags[0] || 'その他'}</Badge>
                            <Badge className="bg-green-100 text-green-800">
                              完了
                            </Badge>
                          </div>
                          <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                            {entry.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Evidence */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-muted-foreground">主な証拠</h4>
                        <p className="text-sm line-clamp-2">{entry.beforeBelief}</p>
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-600">
                            {entry.emotionalImpact}/10
                          </div>
                          <div className="text-xs text-muted-foreground">影響度</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">
                            {entry.tags.length}
                          </div>
                          <div className="text-xs text-muted-foreground">タグ</div>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {entry.createdAt.toLocaleDateString('ja-JP')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {entry.updatedAt.toLocaleDateString('ja-JP')}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" className="text-primary">
                            詳細を見る <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex items-center gap-1"
                            asChild
                          >
                            <a href={`/coach?prefill=${encodeURIComponent(entry.beforeBelief)}&category=${encodeURIComponent(entry.tags[0] || '')}&context=belief_journal`}>
                              <MessageSquare className="h-3 w-3" />
                              相談する
                            </a>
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

        {/* Create Tab */}
        <TabsContent value="create" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>新しい信念エントリーを作成</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="belief">信念</Label>
                    <Textarea
                      id="belief"
                      placeholder="あなたの信念を具体的に記述してください..."
                      value={newEntry.belief}
                      onChange={(e) => setNewEntry({ ...newEntry, belief: e.target.value })}
                      className="min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">カテゴリー</Label>
                    <Select value={newEntry.category} onValueChange={(value) => setNewEntry({ ...newEntry, category: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="カテゴリーを選択" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="キャリア">キャリア</SelectItem>
                        <SelectItem value="人間関係">人間関係</SelectItem>
                        <SelectItem value="個人成長">個人成長</SelectItem>
                        <SelectItem value="価値観">価値観</SelectItem>
                        <SelectItem value="その他">その他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Evidence */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>証拠・根拠</Label>
                    <Button variant="outline" size="sm" onClick={addEvidence}>
                      <Plus className="h-4 w-4 mr-2" />
                      証拠を追加
                    </Button>
                  </div>
                  {newEntry.evidence.map((evidence, index) => (
                    <div key={index} className="flex gap-2">
                      <Textarea
                        placeholder={`証拠 ${index + 1}: この信念を支持する具体的な経験や事実...`}
                        value={evidence}
                        onChange={(e) => updateEvidence(index, e.target.value)}
                        className="min-h-[80px]"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setNewEntry(prev => ({
                          ...prev,
                          evidence: prev.evidence.filter((_, i) => i !== index)
                        }))}
                        disabled={newEntry.evidence.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Challenges */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>反証・疑問</Label>
                    <Button variant="outline" size="sm" onClick={addChallenge}>
                      <Plus className="h-4 w-4 mr-2" />
                      反証を追加
                    </Button>
                  </div>
                  {newEntry.challenges.map((challenge, index) => (
                    <div key={index} className="flex gap-2">
                      <Textarea
                        placeholder={`反証 ${index + 1}: この信念に疑問を投げかける事実や経験...`}
                        value={challenge}
                        onChange={(e) => updateChallenge(index, e.target.value)}
                        className="min-h-[80px]"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setNewEntry(prev => ({
                          ...prev,
                          challenges: prev.challenges.filter((_, i) => i !== index)
                        }))}
                        disabled={newEntry.challenges.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Levels */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>明確度: {newEntry.clarityLevel[0]}/10</Label>
                    <Slider
                      value={newEntry.clarityLevel}
                      onValueChange={(value) => setNewEntry({ ...newEntry, clarityLevel: value })}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>曖昧</span>
                      <span>明確</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>確信度: {newEntry.confidenceLevel[0]}/10</Label>
                    <Slider
                      value={newEntry.confidenceLevel}
                      onValueChange={(value) => setNewEntry({ ...newEntry, confidenceLevel: value })}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>疑問</span>
                      <span>確信</span>
                    </div>
                  </div>
                </div>

                {/* Action Plan */}
                <div className="space-y-2">
                  <Label htmlFor="actionPlan">アクションプラン（任意）</Label>
                  <Textarea
                    id="actionPlan"
                    placeholder="この信念に基づいて取る具体的な行動..."
                    value={newEntry.actionPlan}
                    onChange={(e) => setNewEntry({ ...newEntry, actionPlan: e.target.value })}
                    className="min-h-[100px]"
                  />
                </div>

                {/* Reflection */}
                <div className="space-y-2">
                  <Label htmlFor="reflection">振り返り（任意）</Label>
                  <Textarea
                    id="reflection"
                    placeholder="この信念について感じることや考えること..."
                    value={newEntry.reflection}
                    onChange={(e) => setNewEntry({ ...newEntry, reflection: e.target.value })}
                    className="min-h-[100px]"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-4 pt-4">
                  <Button onClick={handleSaveEntry} disabled={!newEntry.belief.trim()}>
                    <Save className="mr-2 h-4 w-4" />
                    エントリーを保存
                  </Button>
                  <Button 
                    variant="outline" 
                    disabled={!newEntry.belief.trim()}
                    asChild
                  >
                    <a href={`/coach?prefill=${encodeURIComponent(newEntry.belief)}&category=${encodeURIComponent(newEntry.category)}&context=belief_creation&evidence=${encodeURIComponent(newEntry.evidence.filter(e => e.trim()).join('|||'))}&challenges=${encodeURIComponent(newEntry.challenges.filter(c => c.trim()).join('|||'))}&clarity=${newEntry.clarityLevel[0]}&confidence=${newEntry.confidenceLevel[0]}`}>
                      <MessageSquare className="mr-2 h-4 w-4" />
                      AIと相談してから保存
                    </a>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setActiveTab('entries')}
                  >
                    キャンセル
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: '総エントリー数', value: mockBeliefEntries.length, icon: '📝', color: 'text-blue-600' },
                { label: '平均明確度', value: '7.8', icon: '🔍', color: 'text-green-600' },
                { label: 'アクティブ信念', value: mockBeliefEntries.length, icon: '✅', color: 'text-purple-600' },
                { label: '今月の追加', value: '8', icon: '📈', color: 'text-orange-600' }
              ].map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="text-center space-y-2">
                      <div className="text-2xl">{stat.icon}</div>
                      <div className={`text-2xl font-bold ${stat.color}`}>
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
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