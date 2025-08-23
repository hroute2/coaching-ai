// AI API クライアント関数

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface UserProfile {
  name?: string;
  goals?: string[];
  challenges?: string[];
}

export interface BeliefTransformationResult {
  afterBelief: string;
  explanation: string;
  actionSteps: string[];
  originalBelief: string;
  timestamp: string;
}

export interface ChatResponse {
  message: string;
  timestamp: string;
}

export interface PersonalInsight {
  id: string;
  title: string;
  description: string;
  category: 'goal-alignment' | 'belief-improvement' | 'action-recommendation' | 'mindset-shift';
  priority: 'high' | 'medium' | 'low';
  actionable: boolean;
}

export interface InsightGenerationResult {
  insights: PersonalInsight[];
  summary: string;
  timestamp: string;
}

/**
 * AIチャット機能を使用する
 */
export async function sendChatMessage(
  message: string,
  options: {
    conversationHistory?: ChatMessage[];
    type?: 'coaching' | 'general';
    userProfile?: UserProfile;
  } = {}
): Promise<ChatResponse> {
  const response = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      conversationHistory: options.conversationHistory || [],
      type: options.type || 'coaching',
      userProfile: options.userProfile || {},
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'AI応答の取得に失敗しました');
  }

  return await response.json();
}

/**
 * 信念変換機能を使用する
 */
export async function transformBelief(
  beforeBelief: string,
  context: string = '',
  category: string = ''
): Promise<BeliefTransformationResult> {
  const response = await fetch('/api/ai/belief/transform', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      beforeBelief,
      context,
      category,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || '信念変換の実行に失敗しました');
  }

  return await response.json();
}

/**
 * パーソナライズされたインサイトを生成する
 */
export async function generatePersonalInsights(
  userGoals: string[],
  currentBeliefs: Array<{belief: string; category: string; impact: number}>,
  options: {
    focusArea?: string;
    timeframe?: 'short' | 'medium' | 'long';
  } = {}
): Promise<InsightGenerationResult> {
  const response = await fetch('/api/ai/insights/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userGoals,
      currentBeliefs,
      focusArea: options.focusArea || 'general',
      timeframe: options.timeframe || 'medium',
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'インサイト生成に失敗しました');
  }

  return await response.json();
}

export interface BeliefAnalysisResult {
  identifiedBeliefs: Array<{
    belief: string;
    category: 'empowering' | 'limiting' | 'neutral';
    impact: 'high' | 'medium' | 'low';
    description: string;
  }>;
  overallAssessment: {
    score: number; // 1-10
    summary: string;
    strengths: string[];
    limitations: string[];
  };
  recommendations: Array<{
    currentBelief: string;
    suggestedBelief: string;
    rationale: string;
    actionSteps: string[];
  }>;
  timestamp: string;
}

/**
 * 信念を分析する
 */
export async function analyzeBeliefs(
  thoughts: string,
  emotions: string,
  behaviors: string,
  perspectives: string,
  goals?: string[]
): Promise<BeliefAnalysisResult> {
  const response = await fetch('/api/ai/belief/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      thoughts,
      emotions,
      behaviors,
      perspectives,
      goals: goals || [],
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || '信念分析に失敗しました');
  }

  return await response.json();
}

export interface BeliefDetectionResult {
  detectedBeliefs: Array<{
    belief: string;
    category: 'empowering' | 'limiting' | 'neutral';
    confidence: number;
    evidence: string;
    impactLevel: 'high' | 'medium' | 'low';
  }>;
  emotionalPatterns: Array<{
    emotion: string;
    intensity: number;
    triggers: string[];
    relatedBeliefs: string[];
  }>;
  recommendations: Array<{
    type: 'awareness' | 'reframe' | 'practice';
    title: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
  }>;
}

/**
 * コンテンツから自動的に信念を検出する
 */
export async function detectBeliefs(
  content: string,
  context: 'checkin' | 'coaching' | 'journal' | 'general' = 'general'
): Promise<BeliefDetectionResult> {
  const response = await fetch('/api/ai/belief/detect', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      content,
      context,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || '信念検出に失敗しました');
  }

  return await response.json();
}

export interface BeliefRewritingPlan {
  progressiveSteps: Array<{
    step: number;
    level: number;
    belief: string;
    rationale: string;
    practiceActions: string[];
    timeframe: string;
  }>;
  finalTargetBelief: string;
  keyMilestones: Array<{
    level: number;
    description: string;
    indicators: string[];
  }>;
  supportResources: Array<{
    type: 'affirmation' | 'exercise' | 'reading' | 'practice';
    title: string;
    content: string;
  }>;
  potentialChallenges: Array<{
    challenge: string;
    solution: string;
  }>;
}

/**
 * 段階的信念書き換えプランを作成する
 */
export async function createBeliefRewritingPlan(
  belief: string,
  currentLevel: number = 1,
  targetGoals: string[] = [],
  personalContext: string = ''
): Promise<BeliefRewritingPlan> {
  const response = await fetch('/api/ai/belief/rewrite', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      belief,
      currentLevel,
      targetGoals,
      personalContext,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || '書き換えプラン作成に失敗しました');
  }

  return await response.json();
}

export interface BeliefCoachingPlan {
  personalizedPlan: {
    duration: string;
    focusAreas: string[];
    weeklyGoals: Array<{
      week: number;
      focus: string;
      objectives: string[];
      activities: string[];
      checkpoints: string[];
    }>;
  };
  dailyPractices: Array<{
    name: string;
    description: string;
    frequency: 'daily' | 'weekly' | 'as-needed';
    duration: string;
    category: 'mindset' | 'action' | 'reflection';
  }>;
  milestoneChecks: Array<{
    week: number;
    title: string;
    criteria: string[];
    adjustmentOptions: string[];
  }>;
  adaptiveStrategies: Array<{
    scenario: string;
    strategy: string;
    tools: string[];
  }>;
  progressTracking: {
    metrics: string[];
    checkInFrequency: 'weekly' | 'bi-weekly' | 'monthly';
    reportingStyle: 'visual' | 'written' | 'conversation';
  };
}

/**
 * AI信念コーチングプランを作成する
 */
export async function createBeliefCoachingPlan(
  beliefAnalysis: any,
  goals: string[] = [],
  preferences: any = {},
  currentChallenges: string[] = []
): Promise<BeliefCoachingPlan> {
  const response = await fetch('/api/ai/belief/coach', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      beliefAnalysis,
      goals,
      preferences,
      currentChallenges,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'コーチングプラン作成に失敗しました');
  }

  return await response.json();
}

/**
 * API接続状態を確認する
 */
export async function checkApiStatus(): Promise<{
  chat: boolean;
  beliefTransform: boolean;
  error?: string;
}> {
  try {
    const [chatResponse, beliefResponse] = await Promise.allSettled([
      fetch('/api/ai/chat'),
      fetch('/api/ai/belief/transform'),
    ]);

    return {
      chat: chatResponse.status === 'fulfilled' && chatResponse.value.ok,
      beliefTransform: beliefResponse.status === 'fulfilled' && beliefResponse.value.ok,
    };
  } catch (error) {
    return {
      chat: false,
      beliefTransform: false,
      error: error instanceof Error ? error.message : '不明なエラー',
    };
  }
}

/**
 * エラーハンドリング用のユーティリティ
 */
export class AIApiError extends Error {
  constructor(
    message: string,
    public code?: string,
    public status?: number
  ) {
    super(message);
    this.name = 'AIApiError';
  }
}

/**
 * APIレスポンスのリトライ機能付きフェッチ
 */
export async function fetchWithRetry(
  url: string,
  options: RequestInit,
  maxRetries: number = 3
): Promise<Response> {
  let lastError: Error;

  for (let i = 0; i <= maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      
      if (response.ok) {
        return response;
      }
      
      // 4xx エラーの場合はリトライしない
      if (response.status >= 400 && response.status < 500) {
        throw new AIApiError(
          `クライアントエラー: ${response.status}`,
          'CLIENT_ERROR',
          response.status
        );
      }
      
      throw new AIApiError(
        `サーバーエラー: ${response.status}`,
        'SERVER_ERROR',
        response.status
      );
    } catch (error) {
      lastError = error instanceof Error ? error : new Error('不明なエラー');
      
      // 最後の試行でない場合は待機
      if (i < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
      }
    }
  }

  throw lastError!;
}