'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Brain,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Clock,
  Target,
  Lightbulb,
  BarChart3,
  Star,
  RefreshCw,
  FileText,
  Eye
} from 'lucide-react';
import { mockBeliefDiagnosis } from '@/lib/belief';

interface Question {
  id: string;
  category: string;
  question: string;
  type: 'scale' | 'choice' | 'text';
  options?: string[];
  required: boolean;
}

const diagnosticQuestions: Question[] = [
  {
    id: '1',
    category: '自己認識',
    question: '自分の価値観を明確に理解していると感じますか？',
    type: 'scale',
    required: true
  },
  {
    id: '2', 
    category: '自己認識',
    question: '自分の強みと弱みを客観視できていますか？',
    type: 'scale',
    required: true
  },
  {
    id: '3',
    category: '目標設定',
    question: '人生における主要な目標が明確に定められていますか？',
    type: 'scale',
    required: true
  },
  {
    id: '4',
    category: '目標設定', 
    question: '目標達成への具体的な計画がありますか？',
    type: 'scale',
    required: true
  },
  {
    id: '5',
    category: '成長マインド',
    question: '失敗を学習の機会として捉えることができますか？',
    type: 'scale',
    required: true
  },
  {
    id: '6',
    category: '成長マインド',
    question: '新しい挑戦に対してどのような姿勢を取りますか？',
    type: 'choice',
    options: [
      '積極的に挑戦する',
      '慎重に検討してから行動する',
      'できるだけ避ける',
      'その時の気分による'
    ],
    required: true
  },
  {
    id: '7',
    category: '人間関係',
    question: '他者との関係構築において重要だと思うことは何ですか？',
    type: 'choice',
    options: [
      '誠実さと信頼',
      '共通の価値観',
      '相互の尊重',
      'コミュニケーション能力'
    ],
    required: true
  },
  {
    id: '8',
    category: '人間関係',
    question: '対立や衝突をどのように解決しますか？',
    type: 'text',
    required: false
  }
];

export default function BeliefDiagnosisPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = diagnosticQuestions[currentStep];
  const progress = ((currentStep + 1) / diagnosticQuestions.length) * 100;

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentStep < diagnosticQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsCompleted(true);
  };

  const canProceed = () => {
    const answer = answers[currentQuestion.id];
    if (!currentQuestion.required) return true;
    if (currentQuestion.type === 'scale') return answer >= 1 && answer <= 10;
    if (currentQuestion.type === 'choice') return answer && answer.length > 0;
    if (currentQuestion.type === 'text') return answer && answer.trim().length > 0;
    return false;
  };

  const latestDiagnosis = mockBeliefDiagnosis;

  if (isCompleted) {
    return (
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold">診断が完了しました！</h1>
            <p className="text-muted-foreground">
              あなたの信念システムの分析結果をお伝えします
            </p>
          </div>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                診断結果サマリー
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    {latestDiagnosis.aiAnalysis.overallScore}/10
                  </div>
                  <p className="text-muted-foreground">総合スコア</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {latestDiagnosis.categories.map((category, index) => (
                    <div key={index} className="text-center space-y-2">
                      <h4 className="font-medium">{category.name}</h4>
                      <div className="text-2xl font-bold text-primary">
                        {category.score}
                      </div>
                      <Progress value={category.score * 10} className="h-2" />
                      <p className="text-xs text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Lightbulb className="h-4 w-4" />
                    主要インサイト
                  </h4>
                  {latestDiagnosis.insights.map((insight, index) => (
                    <div key={index} className="p-4 bg-muted/30 rounded-lg">
                      <p className="text-sm">{insight}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    推奨アクション
                  </h4>
                  {latestDiagnosis.aiAnalysis.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 border rounded-lg">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h5 className="font-medium mb-1">{rec.title}</h5>
                        <p className="text-sm text-muted-foreground">{rec.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  <Button className="flex-1" asChild>
                    <a href="/belief/journal">
                      <FileText className="mr-2 h-4 w-4" />
                      ジャーナルを開始
                    </a>
                  </Button>
                  <Button variant="outline" className="flex-1" asChild>
                    <a href="/belief/trends">
                      <BarChart3 className="mr-2 h-4 w-4" />
                      詳細分析を見る
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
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
            信念診断
          </h1>
          <p className="text-muted-foreground mt-2">
            あなたの信念システムを深く理解するための診断です
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="flex items-center gap-2">
            <Clock className="h-3 w-3" />
            約15分
          </Badge>
          <Badge variant="secondary">
            {currentStep + 1} / {diagnosticQuestions.length}
          </Badge>
        </div>
      </motion.div>

      {/* Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>進捗状況</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Question */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Main Question */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{currentQuestion.category}</Badge>
                {currentQuestion.required && (
                  <Badge variant="destructive" className="text-xs">必須</Badge>
                )}
              </div>
              <CardTitle className="text-xl leading-relaxed">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {currentQuestion.type === 'scale' && (
                <div className="space-y-4">
                  <div className="text-sm text-muted-foreground text-center">
                    1 (全くそう思わない) ～ 10 (強くそう思う)
                  </div>
                  <div className="grid grid-cols-10 gap-2">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                      <Button
                        key={num}
                        variant={answers[currentQuestion.id] === num ? "default" : "outline"}
                        size="sm"
                        className="aspect-square"
                        onClick={() => handleAnswer(currentQuestion.id, num)}
                      >
                        {num}
                      </Button>
                    ))}
                  </div>
                  {answers[currentQuestion.id] && (
                    <div className="text-center">
                      <Badge variant="secondary">
                        選択した値: {answers[currentQuestion.id]}
                      </Badge>
                    </div>
                  )}
                </div>
              )}

              {currentQuestion.type === 'choice' && (
                <RadioGroup
                  value={answers[currentQuestion.id] || ''}
                  onValueChange={(value) => handleAnswer(currentQuestion.id, value)}
                >
                  <div className="space-y-3">
                    {currentQuestion.options?.map((option, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`option-${index}`} />
                        <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              )}

              {currentQuestion.type === 'text' && (
                <div className="space-y-2">
                  <Textarea
                    placeholder="自由にお答えください..."
                    value={answers[currentQuestion.id] || ''}
                    onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                    className="min-h-[120px]"
                  />
                  <div className="text-xs text-muted-foreground">
                    {!currentQuestion.required && '（任意回答）'}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  前の質問
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={!canProceed() || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      分析中...
                    </>
                  ) : currentStep === diagnosticQuestions.length - 1 ? (
                    <>
                      診断完了
                      <CheckCircle className="ml-2 h-4 w-4" />
                    </>
                  ) : (
                    <>
                      次の質問
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Previous Results */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">前回の結果</CardTitle>
            </CardHeader>
            <CardContent>
              {mockBeliefDiagnosis ? (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {latestDiagnosis.aiAnalysis.overallScore}/10
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {latestDiagnosis.createdAt.toLocaleDateString('ja-JP')}
                    </p>
                  </div>
                  <div className="space-y-2">
                    {latestDiagnosis.categories.slice(0, 3).map((category, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span>{category.name}</span>
                        <span className="font-medium">{category.score}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="w-full" asChild>
                    <a href="/belief/trends">
                      <Eye className="mr-2 h-4 w-4" />
                      詳細を見る
                    </a>
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Brain className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">初回診断です</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                診断のコツ
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>• 直感を大切にして、最初に思い浮かんだ答えを選んでください</p>
                <p>• 「理想の自分」ではなく「現在の自分」について答えてください</p>
                <p>• 正解はありません。正直に答えることが重要です</p>
                <p>• 迷った時は、最近の経験を思い出してみてください</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}