'use client';

import { useState, useEffect, useRef } from 'react';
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
  Target,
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
  BarChart3,
  Heart,
  CheckCircle,
  Shield,
  AlertTriangle,
  Trash2,
  Bot
} from 'lucide-react';
import { 
  mockBeliefDiagnosis, 
  mockBeliefTrends, 
  generateBeliefProgressData,
  getLatestBeliefAnalysis,
  getBeliefAnalysisResults,
  loadBeliefAnalysisFromStorage,
  deleteBelief,
  calculateBeliefStatistics,
  prepareBeliefForCoaching,
  generateRealBeliefProgressData,
  generateRealWeeklyPositivityData,
  generateRealWeeklyEntriesData,
  generateRealBeliefTrends,
  getBeliefEntries
} from '@/lib/belief';
import { generatePersonalInsights, type PersonalInsight } from '@/lib/api-client';
import { currentUser } from '@/lib/data';

export default function BeliefHomePage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [personalInsights, setPersonalInsights] = useState<PersonalInsight[]>([]);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);
  const [latestAnalysis, setLatestAnalysis] = useState<any>(null);
  const [allAnalyses, setAllAnalyses] = useState<any[]>([]);
  const [beliefStats, setBeliefStats] = useState({ empowering: 0, limiting: 0, neutral: 0, total: 0 });
  const isLoadingRef = useRef(false);

  // コンポーネント初期化時とページに戻ってきた時にデータを読み込み
  useEffect(() => {
    const loadLatestData = () => {
      if (isLoadingRef.current) return; // 重複実行を防止
      isLoadingRef.current = true;
      
      try {
        loadBeliefAnalysisFromStorage();
        const latest = getLatestBeliefAnalysis();
        const all = getBeliefAnalysisResults();
        console.log('Dashboard: Loading latest analysis:', latest);
        console.log('Dashboard: All analyses:', all);
        
        // データが変更された場合のみ更新
        if (JSON.stringify(latest) !== JSON.stringify(latestAnalysis)) {
          setLatestAnalysis(latest);
        }
        if (JSON.stringify(all) !== JSON.stringify(allAnalyses)) {
          setAllAnalyses(all);
          // 統計も更新
          const stats = calculateBeliefStatistics();
          setBeliefStats(stats);
        }
      } finally {
        isLoadingRef.current = false;
      }
    };
    
    loadLatestData();
    
    // ページが表示されるたびにデータを更新
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('Dashboard: Page became visible, reloading data');
        setTimeout(loadLatestData, 100); // 少し遅延して実行
      }
    };
    
    // ページフォーカス時にもデータを更新
    const handleFocus = () => {
      console.log('Dashboard: Page focused, reloading data');
      setTimeout(loadLatestData, 100); // 少し遅延して実行
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleFocus);
    
    // 定期的なデータ更新 (5秒おき)
    const interval = setInterval(() => {
      if (!document.hidden) {
        loadLatestData();
      }
    }, 5000);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
      clearInterval(interval);
    };
  }, [latestAnalysis]);
  
  // activeTabが変更された時にも最新データを取得
  useEffect(() => {
    console.log('Dashboard: Tab changed to:', activeTab);
    const loadData = () => {
      loadBeliefAnalysisFromStorage();
      const latest = getLatestBeliefAnalysis();
      const all = getBeliefAnalysisResults();
      console.log('Dashboard: Latest analysis after tab change:', latest);
      console.log('Dashboard: All analyses after tab change:', all);
      setLatestAnalysis(latest);
      setAllAnalyses(all);
    };
    
    // タブ切り替え時は即座に更新
    setTimeout(loadData, 50);
  }, [activeTab]);

  // Get real data
  const realTrends = generateRealBeliefTrends();
  const progressData = generateRealBeliefProgressData(8);
  const weeklyPositivityData = generateRealWeeklyPositivityData(12);
  const weeklyEntriesData = generateRealWeeklyEntriesData(12);
  
  // Calculate real statistics
  const totalAnalyses = allAnalyses.length;
  const totalEntries = getBeliefEntries().length;
  const totalActivities = totalAnalyses + totalEntries;


  // インサイト生成のための関数
  const generateInsights = async () => {
    if (isLoadingInsights) return;
    
    setIsLoadingInsights(true);
    try {
      // ユーザーの目標を取得（設定から）
      const userGoals = currentUser.goals || ['個人の成長と目標達成', 'より良い人間関係の構築'];
      
      // 現在の信念を取得
      const currentBeliefs = (latestAnalysis?.identifiedBeliefs || []).slice(0, 5).map((belief: any) => ({
        belief: belief.belief,
        category: belief.category || '一般',
        impact: belief.impact === 'high' ? 8 : belief.impact === 'medium' ? 5 : 3
      }));

      const result = await generatePersonalInsights(userGoals, currentBeliefs, {
        focusArea: 'belief-improvement',
        timeframe: 'medium'
      });

      setPersonalInsights(result.insights);
    } catch (error) {
      console.error('インサイト生成エラー:', error);
      // エラー時はフォールバック表示
      setPersonalInsights([
        {
          id: 'fallback',
          title: '信念の見直し',
          description: 'あなたの信念エントリーを定期的に見直し、成長に向けた改善点を見つけましょう。',
          category: 'belief-improvement',
          priority: 'medium',
          actionable: true
        }
      ]);
    } finally {
      setIsLoadingInsights(false);
    }
  };

  // インサイトタブがアクティブになったときに生成
  useEffect(() => {
    if (activeTab === 'insights' && personalInsights.length === 0) {
      generateInsights();
    }
  }, [activeTab]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'goal-alignment': return Target;
      case 'belief-improvement': return Lightbulb;
      case 'action-recommendation': return ArrowRight;
      case 'mindset-shift': return Brain;
      default: return Lightbulb;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-white';
      case 'medium': return 'border-l-orange-500 bg-white';
      case 'low': return 'border-l-blue-500 bg-white';
      default: return 'border-l-gray-500 bg-white';
    }
  };

  const getBeliefCategoryColor = (category: string) => {
    switch (category) {
      case 'empowering': return 'bg-green-100 text-green-800 border-green-200';
      case 'limiting': return 'bg-red-100 text-red-800 border-red-200';
      case 'neutral': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getBeliefCategoryIcon = (category: string) => {
    switch (category) {
      case 'empowering': return Shield;
      case 'limiting': return AlertTriangle;
      case 'neutral': return Target;
      default: return Brain;
    }
  };

  // 信念を削除する関数
  const handleDeleteBelief = async (analysisTimestamp: string, beliefIndex: number) => {
    if (confirm('この信念を削除しますか？')) {
      try {
        deleteBelief(analysisTimestamp, beliefIndex);
        // データを再読み込み
        const latest = getLatestBeliefAnalysis();
        const all = getBeliefAnalysisResults();
        setLatestAnalysis(latest);
        setAllAnalyses(all);
        const stats = calculateBeliefStatistics();
        setBeliefStats(stats);
      } catch (error) {
        console.error('信念の削除に失敗しました:', error);
        alert('削除に失敗しました');
      }
    }
  };

  // AIコーチングにジャンプする関数
  const handleCoachBelief = (belief: any) => {
    const coachingData = prepareBeliefForCoaching(belief);
    const queryParams = new URLSearchParams({
      prefill: JSON.stringify(coachingData),
      context: 'belief_coaching'
    }).toString();
    window.location.href = `/coach?${queryParams}`;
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
            <Brain className="h-8 w-8 text-primary" />
            信念ダッシュボード
          </h1>
          <p className="text-muted-foreground mt-2">
            あなたの信念システムの成長と変化を可視化します
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="secondary" className="px-3 py-1">
            AI分析システム
          </Badge>
          <Button asChild>
            <a href="/belief/diagnosis">
              <Brain className="h-4 w-4 mr-2" />
              新しい分析を実行
            </a>
          </Button>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="overview">信念管理</TabsTrigger>
          <TabsTrigger value="insights">AI提案</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">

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
                          <h4 className="font-medium">AI信念分析</h4>
                          <p className="text-sm text-muted-foreground">
                            最新の分析結果
                          </p>
                        </div>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Brain className="h-3 w-3" />
                          AI分析
                        </Badge>
                      </div>

                      {latestAnalysis ? (
                        <div className="space-y-4">
                          <div className="text-xs text-gray-500 mb-2">
                            最新分析: {latestAnalysis.createdAt ? new Date(latestAnalysis.createdAt).toLocaleString('ja-JP') : 'N/A'}
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-center">
                              <div className="text-sm font-medium text-green-700 mb-1">効果的な信念</div>
                              <div className="text-xl font-bold text-green-600">
                                {beliefStats.empowering}
                              </div>
                              <div className="text-xs text-green-600">目標達成を促進</div>
                            </div>
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-center">
                              <div className="text-sm font-medium text-red-700 mb-1">制限的な信念</div>
                              <div className="text-xl font-bold text-red-600">
                                {beliefStats.limiting}
                              </div>
                              <div className="text-xs text-red-600">改善が必要</div>
                            </div>
                          </div>
                          
                          <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="text-2xl font-bold text-primary">
                                {latestAnalysis.overallAssessment?.score || 'N/A'}/10
                              </div>
                              <div className="text-sm text-gray-600">信念システムスコア</div>
                            </div>
                            <p className="text-xs text-gray-600">
                              {latestAnalysis.createdAt && new Date(latestAnalysis.createdAt).toLocaleDateString('ja-JP')} に分析
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-center">
                            <div className="text-sm font-medium text-gray-500 mb-1">効果的な信念</div>
                            <div className="text-xl font-bold text-gray-400">?</div>
                            <div className="text-xs text-gray-400">分析未実施</div>
                          </div>
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-center">
                            <div className="text-sm font-medium text-gray-500 mb-1">制限的な信念</div>
                            <div className="text-xl font-bold text-gray-400">?</div>
                            <div className="text-xs text-gray-400">分析未実施</div>
                          </div>
                        </div>
                      )}

                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Lightbulb className="h-4 w-4 text-blue-600" />
                          <span className="font-medium text-blue-800">最新の改善提案</span>
                        </div>
                        <p className="text-sm text-blue-700">
                          あなたの考え方、感情、行動を分析して個人的な信念改善提案を生成します
                        </p>
                        <Button variant="outline" size="sm" className="mt-2" asChild>
                          <a href="/belief/diagnosis">
                            <Brain className="mr-1 h-3 w-3" />
                            新しい分析を実行
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* All Identified Beliefs from All Analyses */}
              {allAnalyses.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Target className="h-5 w-5" />
                          特定された信念 (全{allAnalyses.reduce((total, analysis) => total + (analysis.identifiedBeliefs?.length || 0), 0)}件)
                        </span>
                        <Button variant="ghost" size="sm" asChild>
                          <a href="/belief/diagnosis">
                            新しい分析 <ArrowRight className="ml-1 h-4 w-4" />
                          </a>
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {allAnalyses.map((analysis, analysisIndex) => (
                        <div key={analysis.id || analysisIndex} className="space-y-4">
                          <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                            <h5 className="text-sm font-semibold text-gray-700">
                              分析 {analysisIndex + 1} ({analysis.createdAt ? new Date(analysis.createdAt).toLocaleDateString('ja-JP') : '日付不明'})
                            </h5>
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary" className="text-xs">
                                信念 {(analysis.identifiedBeliefs || []).length}件
                              </Badge>
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${
                                  analysis.overallAssessment?.score >= 7 ? 'text-green-600 border-green-300' :
                                  analysis.overallAssessment?.score >= 5 ? 'text-yellow-600 border-yellow-300' :
                                  'text-red-600 border-red-300'
                                }`}
                              >
                                スコア {analysis.overallAssessment?.score || 'N/A'}/10
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 gap-3">
                            {(analysis.identifiedBeliefs || []).map((belief: any, beliefIndex: number) => {
                              const IconComponent = getBeliefCategoryIcon(belief.category);
                              return (
                                <div key={beliefIndex} className="flex items-start gap-3 p-4 rounded-lg border bg-gray-50 hover:bg-gray-100 transition-colors">
                                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center flex-shrink-0">
                                    <IconComponent className="h-4 w-4 text-gray-600" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <Badge className={`${getBeliefCategoryColor(belief.category)} text-xs`}>
                                        {belief.category === 'empowering' ? '効果的' :
                                         belief.category === 'limiting' ? '制限的' : '中立的'}
                                      </Badge>
                                      <Badge variant="outline" className={`text-xs ${belief.impact === 'high' ? 'text-red-600' : belief.impact === 'medium' ? 'text-yellow-600' : 'text-green-600'}`}>
                                        {belief.impact === 'high' ? '高影響' :
                                         belief.impact === 'medium' ? '中影響' : '低影響'}
                                      </Badge>
                                    </div>
                                    <h6 className="font-medium text-sm text-gray-900 mb-1">"{belief.belief}"</h6>
                                    <p className="text-xs text-gray-700 leading-relaxed line-clamp-2 mb-3">{belief.description}</p>
                                    <div className="flex items-center gap-2">
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-7 px-2 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                        onClick={() => handleCoachBelief(belief)}
                                      >
                                        <Bot className="h-3 w-3 mr-1" />
                                        AIコーチング
                                      </Button>
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-7 px-2 text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
                                        onClick={() => handleDeleteBelief(analysis.timestamp, beliefIndex)}
                                      >
                                        <Trash2 className="h-3 w-3 mr-1" />
                                        削除
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                      
                      <div className="text-center pt-4 border-t border-gray-200">
                        <Button variant="outline" size="sm" asChild>
                          <a href="/belief/diagnosis">
                            新しい分析を実行 <Plus className="ml-1 h-3 w-3" />
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

            </div>

            {/* Sidebar */}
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
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="/belief/diagnosis">
                        <Brain className="mr-3 h-4 w-4" />
                        新しい分析を実行
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <a href="/coach">
                        <MessageSquare className="mr-3 h-4 w-4" />
                        AIコーチに相談
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Practice Tracker */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      今日の実践
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-blue-800 text-sm">推奨実践</span>
                          <Badge variant="secondary" className="text-xs">5分</Badge>
                        </div>
                        <p className="text-sm text-blue-700 mb-2">
                          「私は完璧でなくても価値のある存在だ」を声に出して3回唱える
                        </p>
                        <Button size="sm" className="w-full">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          完了報告
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="p-2 bg-green-50 rounded">
                          <div className="text-lg font-bold text-green-600">7</div>
                          <div className="text-xs text-green-700">連続実践日</div>
                        </div>
                        <div className="p-2 bg-orange-50 rounded">
                          <div className="text-lg font-bold text-orange-600">85%</div>
                          <div className="text-xs text-orange-700">今月の達成率</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </TabsContent>


        {/* Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold">AIインサイト & 改善提案</h3>
                <p className="text-sm text-muted-foreground">
                  分析結果に基づく個人専用の成長アドバイス
                </p>
              </div>
              <Button 
                variant="outline" 
                onClick={generateInsights}
                disabled={isLoadingInsights}
                className="flex items-center gap-2"
              >
                {isLoadingInsights ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    分析中...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    最新の提案を取得
                  </>
                )}
              </Button>
            </div>

            {personalInsights.length === 0 && !isLoadingInsights ? (
              <Card>
                <CardContent className="p-6 text-center">
                  <Lightbulb className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    インサイトを生成するには「インサイト更新」ボタンをクリックしてください
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {personalInsights.map((insight, index) => {
                  const IconComponent = getCategoryIcon(insight.category);
                  return (
                    <motion.div
                      key={insight.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Card className={`border-l-4 ${getPriorityColor(insight.priority)}`}>
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                              <IconComponent className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                                <Badge 
                                  variant={insight.priority === 'high' ? 'destructive' : 
                                          insight.priority === 'medium' ? 'default' : 'secondary'}
                                  className="text-xs"
                                >
                                  {insight.priority === 'high' ? '高' : 
                                   insight.priority === 'medium' ? '中' : '低'}
                                </Badge>
                                {insight.actionable && (
                                  <Badge variant="outline" className="text-xs text-gray-700 border-gray-300">
                                    実行可能
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-900 mb-3 leading-relaxed">
                                {insight.description}
                              </p>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">
                                  カテゴリー: {
                                    insight.category === 'goal-alignment' ? '目標整合性' :
                                    insight.category === 'belief-improvement' ? '信念改善' :
                                    insight.category === 'action-recommendation' ? 'アクション推奨' :
                                    'マインドセット転換'
                                  }
                                </span>
                                {insight.actionable && (
                                  <Button variant="ghost" size="sm" asChild>
                                    <a href="/coach" className="flex items-center gap-1">
                                      <MessageSquare className="h-3 w-3" />
                                      相談する
                                    </a>
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}