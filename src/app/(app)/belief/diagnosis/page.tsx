'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { 
  Brain,
  CheckCircle,
  Target,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  RefreshCw,
  FileText,
  ArrowRight,
  Shield,
  Zap,
  Edit2,
  Save,
  X
} from 'lucide-react';
import { analyzeBeliefs, type BeliefAnalysisResult } from '@/lib/api-client';
import { currentUser } from '@/lib/data';
import { saveBeliefAnalysis, loadBeliefAnalysisFromStorage } from '@/lib/belief';

export default function BeliefDiagnosisPage() {
  const [formData, setFormData] = useState({
    thoughts: '',
    emotions: '',
    behaviors: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<BeliefAnalysisResult | null>(null);
  const [editingBeliefs, setEditingBeliefs] = useState<{[key: number]: boolean}>({});
  const [editedBeliefs, setEditedBeliefs] = useState<{[key: number]: { belief: string; description: string }}>({});

  // コンポーネント初期化時にローカルストレージからデータを読み込み
  useEffect(() => {
    loadBeliefAnalysisFromStorage();
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAnalyze = async () => {
    if (!formData.thoughts.trim() || !formData.emotions.trim() || 
        !formData.behaviors.trim()) {
      alert('すべての項目を入力してください。');
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeBeliefs(
        formData.thoughts,
        formData.emotions,
        formData.behaviors,
        '', // perspectives を空文字列に
        currentUser.goals
      );
      
      // Validate and normalize the result
      const validatedResult = {
        ...result,
        identifiedBeliefs: result.identifiedBeliefs || [],
        overallAssessment: {
          ...result.overallAssessment,
          strengths: result.overallAssessment?.strengths || [],
          limitations: result.overallAssessment?.limitations || []
        },
        recommendations: result.recommendations || []
      };
      
      setAnalysisResult(validatedResult);
      setEditingBeliefs({}); // Reset editing state
      setEditedBeliefs({}); // Reset edited beliefs
      
      try {
        console.log('Diagnosis: Saving analysis result:', validatedResult);
        saveBeliefAnalysis(validatedResult); // 結果を保存
        console.log('Diagnosis: Analysis saved successfully');
      } catch (saveError) {
        console.error('保存エラー:', saveError);
        // 保存に失敗しても分析結果は表示する
      }
    } catch (error) {
      console.error('分析エラー:', error);
      alert('分析中にエラーが発生しました。もう一度お試しください。');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'empowering': return 'bg-green-100 text-green-800 border-green-200';
      case 'limiting': return 'bg-red-100 text-red-800 border-red-200';
      case 'neutral': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'empowering': return Shield;
      case 'limiting': return AlertTriangle;
      case 'neutral': return Target;
      default: return Brain;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const handleEditBelief = (index: number) => {
    setEditingBeliefs(prev => ({ ...prev, [index]: true }));
    const belief = analysisResult!.identifiedBeliefs[index];
    setEditedBeliefs(prev => ({
      ...prev,
      [index]: {
        belief: belief.belief,
        description: belief.description
      }
    }));
  };

  const handleSaveBelief = (index: number) => {
    if (!analysisResult || !editedBeliefs[index]) return;
    
    const updatedResult = {
      ...analysisResult,
      identifiedBeliefs: (analysisResult.identifiedBeliefs || []).map((belief, i) => 
        i === index 
          ? {
              ...belief,
              belief: editedBeliefs[index].belief,
              description: editedBeliefs[index].description
            }
          : belief
      )
    };
    
    setAnalysisResult(updatedResult);
    setEditingBeliefs(prev => ({ ...prev, [index]: false }));
    
    try {
      console.log('Diagnosis: Saving updated belief:', updatedResult);
      const savedResult = saveBeliefAnalysis(updatedResult); // 更新された結果を保存
      console.log('Diagnosis: Updated belief saved successfully:', savedResult);
    } catch (saveError) {
      console.error('保存エラー:', saveError);
      alert('変更の保存に失敗しました。');
    }
  };

  const handleCancelEdit = (index: number) => {
    setEditingBeliefs(prev => ({ ...prev, [index]: false }));
    setEditedBeliefs(prev => {
      const newEdited = { ...prev };
      delete newEdited[index];
      return newEdited;
    });
  };

  const handleBeliefChange = (index: number, field: 'belief' | 'description', value: string) => {
    setEditedBeliefs(prev => ({
      ...prev,
      [index]: {
        ...prev[index],
        [field]: value
      }
    }));
  };

  if (analysisResult) {
    return (
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">信念分析が完了しました！</h1>
            <p className="text-muted-foreground">
              あなたの信念システムの詳細分析結果をお伝えします
            </p>
          </div>
        </motion.div>

        {/* Overall Assessment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                総合評価
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-primary mb-2">
                  {analysisResult.overallAssessment.score}/10
                </div>
                <p className="text-muted-foreground">信念システムスコア</p>
              </div>
              
              <div className="space-y-6">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-gray-900 leading-relaxed">{analysisResult.overallAssessment.summary}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-green-800 flex items-center gap-2 mb-3">
                      <Shield className="h-5 w-5" />
                      強みとなる信念
                    </h4>
                    <ul className="space-y-2">
                      {(analysisResult.overallAssessment.strengths || []).map((strength, index) => (
                        <li key={index} className="text-sm text-green-900 flex items-start gap-2 leading-relaxed bg-white p-2 rounded border-l-4 border-green-400">
                          <span className="text-green-600 mt-0.5 font-bold">•</span>
                          <span>{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-semibold text-red-800 flex items-center gap-2 mb-3">
                      <AlertTriangle className="h-5 w-5" />
                      制限となる信念
                    </h4>
                    <ul className="space-y-2">
                      {(analysisResult.overallAssessment.limitations || []).map((limitation, index) => (
                        <li key={index} className="text-sm text-red-900 flex items-start gap-2 leading-relaxed bg-white p-2 rounded border-l-4 border-red-400">
                          <span className="text-red-600 mt-0.5 font-bold">•</span>
                          <span>{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Identified Beliefs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                特定された信念
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(analysisResult.identifiedBeliefs || []).map((belief, index) => {
                  const IconComponent = getCategoryIcon(belief.category);
                  const isEditing = editingBeliefs[index];
                  const editedBelief = editedBeliefs[index];
                  
                  return (
                    <div key={index} className="p-5 border-2 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-inner">
                          <IconComponent className="h-5 w-5 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <Badge className={getCategoryColor(belief.category)}>
                                {belief.category === 'empowering' ? '効果的' :
                                 belief.category === 'limiting' ? '制限的' : '中立的'}
                              </Badge>
                              <Badge variant="outline" className={getImpactColor(belief.impact)}>
                                {belief.impact === 'high' ? '高影響' :
                                 belief.impact === 'medium' ? '中影響' : '低影響'}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              {isEditing ? (
                                <>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleSaveBelief(index)}
                                    disabled={!editedBelief?.belief.trim() || !editedBelief?.description.trim()}
                                  >
                                    <Save className="h-3 w-3 mr-1" />
                                    保存
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleCancelEdit(index)}
                                  >
                                    <X className="h-3 w-3 mr-1" />
                                    キャンセル
                                  </Button>
                                </>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleEditBelief(index)}
                                >
                                  <Edit2 className="h-3 w-3 mr-1" />
                                  編集
                                </Button>
                              )}
                            </div>
                          </div>
                          
                          {isEditing ? (
                            <div className="space-y-3">
                              <div>
                                <Label className="text-sm font-medium text-gray-700">信念:</Label>
                                <Input
                                  value={editedBelief?.belief || ''}
                                  onChange={(e) => handleBeliefChange(index, 'belief', e.target.value)}
                                  className="mt-1"
                                  placeholder="信念を入力してください"
                                />
                              </div>
                              <div>
                                <Label className="text-sm font-medium text-gray-700">説明:</Label>
                                <Textarea
                                  value={editedBelief?.description || ''}
                                  onChange={(e) => handleBeliefChange(index, 'description', e.target.value)}
                                  className="mt-1 min-h-[80px]"
                                  placeholder="説明を入力してください"
                                />
                              </div>
                            </div>
                          ) : (
                            <>
                              <h4 className="font-semibold mb-2 text-gray-900 text-base">"{belief.belief}"</h4>
                              <p className="text-sm text-gray-800 leading-relaxed bg-gray-50 p-3 rounded-md border-l-2 border-gray-300">{belief.description}</p>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                改善提案
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {(analysisResult.recommendations || []).map((rec, index) => (
                  <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-blue-600" />
                        <h4 className="font-semibold text-blue-900">提案 {index + 1}</h4>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="text-sm font-semibold text-red-800 mb-2">現在の信念:</h5>
                          <div className="p-3 bg-red-50 border border-red-300 rounded-lg">
                            <p className="text-sm text-red-900 font-medium">"{rec.currentBelief}"</p>
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="text-sm font-semibold text-green-800 mb-2">推奨する信念:</h5>
                          <div className="p-3 bg-green-50 border border-green-300 rounded-lg">
                            <p className="text-sm text-green-900 font-medium">"{rec.suggestedBelief}"</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                        <h5 className="text-sm font-semibold text-gray-800 mb-2">変更理由:</h5>
                        <p className="text-sm text-gray-900 leading-relaxed">{rec.rationale}</p>
                      </div>
                      
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <h5 className="text-sm font-semibold text-blue-800 mb-2">具体的なアクション:</h5>
                        <ul className="space-y-2">
                          {(rec.actionSteps || []).map((step, stepIndex) => (
                            <li key={stepIndex} className="text-sm text-blue-900 flex items-start gap-2 leading-relaxed bg-white p-2 rounded border-l-3 border-blue-400">
                              <span className="text-blue-600 mt-0.5 font-bold">•</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-4">
          <Button onClick={() => setAnalysisResult(null)} variant="outline" className="flex-1">
            <RefreshCw className="mr-2 h-4 w-4" />
            新しい分析を実行
          </Button>
          <Button className="flex-1" asChild>
            <a href="/belief">
              <FileText className="mr-2 h-4 w-4" />
              ダッシュボードで確認
            </a>
          </Button>
        </div>
      </div>
    );
  }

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
            AI信念分析
          </h1>
          <p className="text-muted-foreground mt-2">
            あなたの考え方、感情、行動から根底にある信念を分析し、目標達成への効果性を判定します
          </p>
        </div>
        <Badge variant="secondary" className="flex items-center gap-2">
          <Zap className="h-3 w-3" />
          AI分析
        </Badge>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>あなたについて教えてください</CardTitle>
            <p className="text-sm text-muted-foreground">
              以下の3つの項目について、できるだけ詳しく記入してください。正直な回答ほど、より正確な分析結果が得られます。
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="thoughts">現在の考え方・思考パターン</Label>
              <Textarea
                id="thoughts"
                placeholder="普段どのような考え方をしていますか？問題に直面した時、どう考える傾向がありますか？自分の思考の特徴について教えてください。例：「いつも最悪のケースを考えてしまう」「完璧でないと気が済まない」など"
                value={formData.thoughts}
                onChange={(e) => handleInputChange('thoughts', e.target.value)}
                className="min-h-[120px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="emotions">現在の感情状態</Label>
              <Textarea
                id="emotions"
                placeholder="最近どのような感情を感じることが多いですか？ストレス、不安、喜び、満足感など、日常的に感じる感情について教えてください。例：「将来への不安を感じることが多い」「やりがいを感じられない」など"
                value={formData.emotions}
                onChange={(e) => handleInputChange('emotions', e.target.value)}
                className="min-h-[120px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="behaviors">実際の行動・習慣</Label>
              <Textarea
                id="behaviors"
                placeholder="普段どのような行動をとっていますか？仕事や生活の中での習慣、行動パターンについて教えてください。例：「締切ギリギリまで手をつけない」「人に頼るのを避ける傾向がある」など"
                value={formData.behaviors}
                onChange={(e) => handleInputChange('behaviors', e.target.value)}
                className="min-h-[120px]"
              />
            </div>

            <Button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full h-12"
              size="lg"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  AI分析中... (30-60秒お待ちください)
                </>
              ) : (
                <>
                  <Brain className="mr-2 h-4 w-4" />
                  信念を分析する
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold mb-2">信念の特定</h3>
              <p className="text-sm text-muted-foreground">
                あなたの根底にある信念を特定し、効果的・制限的・中立的に分類します
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <Shield className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">効果性の判定</h3>
              <p className="text-sm text-muted-foreground">
                各信念が目標達成にどの程度効果的かを分析し、スコア化します
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <Lightbulb className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">改善提案</h3>
              <p className="text-sm text-muted-foreground">
                制限的な信念をより効果的な信念に変換する具体的な方法を提案します
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}