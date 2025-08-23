// ビリーフモジュール用のダミーデータ
import { BeliefAnalysisResult } from './api-client';

export interface BeliefEntry {
  id: string;
  userId: string;
  title: string;
  beforeBelief: string;
  afterBelief: string;
  memo?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  isPublic: boolean;
  linkedCheckInId?: string;
  emotionalImpact: number; // 1-10
  practiceFrequency: 'daily' | 'weekly' | 'monthly' | 'rarely';
}

export interface BeliefDiagnosis {
  id: string;
  userId: string;
  responses: {
    constraints: string[];
    frequency: string;
    strengths: string[];
    topics: string[];
  };
  aiAnalysis: {
    topConstraints: Array<{
      theme: string;
      impact: number;
      frequency: number;
    }>;
    overallScore: number;
    recommendations: Array<{
      title: string;
      description: string;
    }>;
    suggestedJournalEntries: Array<{
      before: string;
      after: string;
      tags: string[];
    }>;
  };
  categories: Array<{
    name: string;
    score: number;
    description: string;
  }>;
  insights: string[];
  createdAt: Date;
}

export interface BeliefTag {
  id: string;
  name: string;
  category: 'constraint' | 'growth' | 'relationship' | 'work' | 'personal';
  usageCount: number;
  color: string;
}

export interface BeliefTrend {
  period: string;
  totalEntries: number;
  positiveRatio: number; // 0-1
  topTags: string[];
  averageImpact: number;
}

export interface BeliefInspiration {
  id: string;
  beforeBelief: string;
  afterBelief: string;
  tags: string[];
  createdAt: Date;
  helpfulCount: number;
  category: string;
  isAnonymous: boolean;
}

// ビリーフエントリーのストレージ管理
let beliefEntries: BeliefEntry[] = [
  {
    id: '1',
    userId: '1',
    title: '完璧主義の制約を手放す',
    beforeBelief: '私は完璧でなければ価値がない人間だ',
    afterBelief: '私は完璧でなくても十分価値のある存在で、成長し続けることが大切だ',
    memo: '完璧を求めすぎて前に進めないことが多い。80%の完成度でも価値を提供できることを思い出そう。',
    tags: ['完璧主義', '自己受容', '成長マインド'],
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
    isPublic: false,
    emotionalImpact: 8,
    practiceFrequency: 'daily',
  },
  {
    id: '2',
    userId: '1',
    title: 'チーム連携への不安を解消',
    beforeBelief: '他の人に頼むと迷惑をかけてしまう',
    afterBelief: 'チームで協力し合うことで、より良い成果を生み出すことができる',
    memo: '一人で抱え込むよりも、適切に協力を求めることがチーム全体の成長につながる。',
    tags: ['チームワーク', '協力', '遠慮'],
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-19'),
    isPublic: true,
    linkedCheckInId: '1',
    emotionalImpact: 7,
    practiceFrequency: 'weekly',
  },
  {
    id: '3',
    userId: '1',
    title: '失敗に対する恐れを克服',
    beforeBelief: '失敗は恥ずかしいことで避けるべきだ',
    afterBelief: '失敗は成長の機会であり、新しい学びを得るチャンスだ',
    memo: '新しいことに挑戦する際の心理的ハードルを下げるために定期的に思い出したい。',
    tags: ['失敗', '挑戦', '学び', '成長'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-16'),
    isPublic: true,
    emotionalImpact: 9,
    practiceFrequency: 'daily',
  },
];

// ビリーフエントリーを取得する関数
export const getBeliefEntries = (): BeliefEntry[] => {
  return beliefEntries;
};

// ビリーフエントリーを追加する関数
export const addBeliefEntry = (entry: Omit<BeliefEntry, 'id' | 'createdAt' | 'updatedAt'>): BeliefEntry => {
  const newEntry: BeliefEntry = {
    ...entry,
    id: Date.now().toString(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  
  beliefEntries = [newEntry, ...beliefEntries];
  
  // ローカルストレージに保存（ブラウザ環境でのみ）
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('beliefEntries', JSON.stringify(beliefEntries));
    } catch (error) {
      console.error('ローカルストレージへの保存に失敗しました:', error);
    }
  }
  
  return newEntry;
};

// ローカルストレージからビリーフエントリーを読み込む関数
export const loadBeliefEntriesFromStorage = (): void => {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('beliefEntries');
      if (stored) {
        const parsedEntries = JSON.parse(stored);
        // Dateオブジェクトを復元
        beliefEntries = parsedEntries.map((entry: any) => ({
          ...entry,
          createdAt: new Date(entry.createdAt),
          updatedAt: new Date(entry.updatedAt),
        }));
      }
    } catch (error) {
      console.error('ローカルストレージからの読み込みに失敗しました:', error);
    }
  }
};

// 後方互換性のため
export const mockBeliefEntries = beliefEntries;

// 信念分析結果の管理
let beliefAnalysisResults: BeliefAnalysisResult[] = [];

// 信念分析結果を保存する関数
export const saveBeliefAnalysis = (result: BeliefAnalysisResult): void => {
  const analysis: BeliefAnalysisResult = {
    ...result,
    timestamp: new Date().toISOString()
  };
  
  // 新しい分析結果を配列の先頭に追加（蓄積型）
  beliefAnalysisResults = [analysis, ...beliefAnalysisResults];
  
  // ローカルストレージに保存
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('beliefAnalysisResults', JSON.stringify(beliefAnalysisResults));
    } catch (error) {
      console.error('分析結果の保存に失敗しました:', error);
    }
  }
};

// 信念分析結果を取得する関数
export const getBeliefAnalysisResults = (): BeliefAnalysisResult[] => {
  return beliefAnalysisResults;
};

// 最新の信念分析結果を取得する関数
export const getLatestBeliefAnalysis = (): BeliefAnalysisResult | null => {
  return beliefAnalysisResults[0] || null;
};

// 信念分析結果を削除する関数
export const deleteBeliefAnalysis = (timestamp: string): void => {
  beliefAnalysisResults = beliefAnalysisResults.filter(result => result.timestamp !== timestamp);
  
  // ローカルストレージも更新
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('beliefAnalysisResults', JSON.stringify(beliefAnalysisResults));
    } catch (error) {
      console.error('分析結果の削除に失敗しました:', error);
    }
  }
};

// 特定の信念を削除する関数
export const deleteBelief = (analysisTimestamp: string, beliefIndex: number): void => {
  const analysisIndex = beliefAnalysisResults.findIndex(result => result.timestamp === analysisTimestamp);
  if (analysisIndex !== -1 && beliefAnalysisResults[analysisIndex].identifiedBeliefs) {
    beliefAnalysisResults[analysisIndex].identifiedBeliefs.splice(beliefIndex, 1);
    
    // ローカルストレージも更新
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('beliefAnalysisResults', JSON.stringify(beliefAnalysisResults));
      } catch (error) {
        console.error('信念の削除に失敗しました:', error);
      }
    }
  }
};

// 全ての分析結果から統計を計算する関数
export const calculateBeliefStatistics = () => {
  const allBeliefs = beliefAnalysisResults.flatMap(result => result.identifiedBeliefs || []);
  
  return {
    empowering: allBeliefs.filter(b => b.category === 'empowering').length,
    limiting: allBeliefs.filter(b => b.category === 'limiting').length,
    neutral: allBeliefs.filter(b => b.category === 'neutral').length,
    total: allBeliefs.length
  };
};

// ローカルストレージから分析結果を読み込む関数
export const loadBeliefAnalysisFromStorage = (): void => {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('beliefAnalysisResults');
      if (stored) {
        const parsedResults = JSON.parse(stored);
        beliefAnalysisResults = parsedResults;
      }
    } catch (error) {
      console.error('分析結果の読み込みに失敗しました:', error);
      beliefAnalysisResults = [];
    }
  }
};

// AIコーチング用のデータを準備する関数
export const prepareBeliefForCoaching = (belief: any) => {
  return {
    belief: belief.belief,
    category: belief.category,
    impact: belief.impact,
    description: belief.description,
    evidence: belief.evidence,
    rootCause: belief.rootCause
  };
};

// 実際の信念進捗データを生成する関数
export const generateRealBeliefProgressData = (weeks: number = 8) => {
  const data = [];
  const analyses = beliefAnalysisResults;
  const entries = beliefEntries;
  
  for (let i = weeks - 1; i >= 0; i--) {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() - (i * 7));
    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - 7);
    
    // その週の分析結果
    const weekAnalyses = analyses.filter(analysis => {
      const analysisDate = new Date(analysis.timestamp);
      return analysisDate >= startDate && analysisDate <= endDate;
    });
    
    // その週のエントリー
    const weekEntries = entries.filter(entry => {
      return entry.createdAt >= startDate && entry.createdAt <= endDate;
    });
    
    // ポジティブ比率の計算
    let positiveRatio = 0;
    if (weekAnalyses.length > 0) {
      const totalBeliefs = weekAnalyses.reduce((sum, analysis) => 
        sum + (analysis.identifiedBeliefs?.length || 0), 0);
      const empoweringBeliefs = weekAnalyses.reduce((sum, analysis) => 
        sum + (analysis.identifiedBeliefs?.filter(b => b.category === 'empowering').length || 0), 0);
      positiveRatio = totalBeliefs > 0 ? Math.round((empoweringBeliefs / totalBeliefs) * 100) : 0;
    }
    
    // 平均スコア
    const averageScore = weekAnalyses.length > 0 
      ? weekAnalyses.reduce((sum, analysis) => sum + (analysis.overallAssessment?.score || 0), 0) / weekAnalyses.length
      : 0;
    
    data.push({
      week: `${endDate.getMonth() + 1}/${endDate.getDate()}`,
      entries: weekAnalyses.length + weekEntries.length,
      positiveRatio,
      impact: Math.round(averageScore * 10) / 10
    });
  }
  
  return data;
};

// 週次ポジティブ比率の実データを生成
export const generateRealWeeklyPositivityData = (weeks: number = 12) => {
  const data = [];
  
  for (let i = weeks - 1; i >= 0; i--) {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() - (i * 7));
    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - 7);
    
    // その週の分析結果
    const weekAnalyses = beliefAnalysisResults.filter(analysis => {
      const analysisDate = new Date(analysis.timestamp);
      return analysisDate >= startDate && analysisDate <= endDate;
    });
    
    let ratio = 0;
    if (weekAnalyses.length > 0) {
      const totalBeliefs = weekAnalyses.reduce((sum, analysis) => 
        sum + (analysis.identifiedBeliefs?.length || 0), 0);
      const empoweringBeliefs = weekAnalyses.reduce((sum, analysis) => 
        sum + (analysis.identifiedBeliefs?.filter(b => b.category === 'empowering').length || 0), 0);
      ratio = totalBeliefs > 0 ? Math.round((empoweringBeliefs / totalBeliefs) * 100) : 0;
    }
    
    data.push({
      week: `${weeks - i}週前`,
      ratio
    });
  }
  
  return data.reverse();
};

// 週次エントリー数の実データを生成
export const generateRealWeeklyEntriesData = (weeks: number = 12) => {
  const data = [];
  
  for (let i = weeks - 1; i >= 0; i--) {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() - (i * 7));
    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - 7);
    
    // その週のエントリー数
    const weekEntries = beliefEntries.filter(entry => {
      return entry.createdAt >= startDate && entry.createdAt <= endDate;
    });
    
    // その週の分析数
    const weekAnalyses = beliefAnalysisResults.filter(analysis => {
      const analysisDate = new Date(analysis.timestamp);
      return analysisDate >= startDate && analysisDate <= endDate;
    });
    
    data.push({
      week: `${weeks - i}週前`,
      entries: weekEntries.length + weekAnalyses.length
    });
  }
  
  return data.reverse();
};

// 実際のトレンドデータを生成
export const generateRealBeliefTrends = () => {
  const trends = [];
  const monthsToShow = 3;
  
  for (let i = monthsToShow - 1; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
    const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    
    // その月のデータ
    const monthEntries = beliefEntries.filter(entry => 
      entry.createdAt >= monthStart && entry.createdAt <= monthEnd);
    const monthAnalyses = beliefAnalysisResults.filter(analysis => {
      const analysisDate = new Date(analysis.timestamp);
      return analysisDate >= monthStart && analysisDate <= monthEnd;
    });
    
    // ポジティブ比率計算
    const totalBeliefs = monthAnalyses.reduce((sum, analysis) => 
      sum + (analysis.identifiedBeliefs?.length || 0), 0);
    const empoweringBeliefs = monthAnalyses.reduce((sum, analysis) => 
      sum + (analysis.identifiedBeliefs?.filter(b => b.category === 'empowering').length || 0), 0);
    const positiveRatio = totalBeliefs > 0 ? empoweringBeliefs / totalBeliefs : 0;
    
    // 平均影響度
    const avgImpact = monthEntries.length > 0 
      ? monthEntries.reduce((sum, entry) => sum + entry.emotionalImpact, 0) / monthEntries.length
      : 0;
    
    // 人気タグ
    const allTags = monthEntries.flatMap(entry => entry.tags);
    const tagCounts = allTags.reduce((counts, tag) => {
      counts[tag] = (counts[tag] || 0) + 1;
      return counts;
    }, {} as Record<string, number>);
    const topTags = Object.entries(tagCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([tag]) => tag);
    
    trends.push({
      period: `${date.getFullYear()}年${date.getMonth() + 1}月`,
      totalEntries: monthEntries.length + monthAnalyses.length,
      positiveRatio,
      topTags: topTags.length > 0 ? topTags : ['データなし'],
      averageImpact: Math.round(avgImpact * 10) / 10
    });
  }
  
  return trends;
};

// ダミー診断データ
export const mockBeliefDiagnosis: BeliefDiagnosis = {
  id: '1',
  userId: '1',
  responses: {
    constraints: [
      '完璧でなければならない',
      '他人に迷惑をかけてはいけない',
      '失敗は恥ずかしい',
      '批判されるのが怖い'
    ],
    frequency: '毎日のように感じる',
    strengths: ['論理的思考', 'チームワーク', '学習意欲'],
    topics: ['仕事', '人間関係', '自己成長'],
  },
  aiAnalysis: {
    topConstraints: [
      {
        theme: '完璧主義',
        impact: 8,
        frequency: 9,
      },
      {
        theme: '他者配慮過多',
        impact: 7,
        frequency: 8,
      },
      {
        theme: '失敗回避',
        impact: 6,
        frequency: 7,
      },
    ],
    overallScore: 7,
    recommendations: [
      {
        title: '完璧主義的思考パターンの認識と緩和',
        description: '完璧を求めすぎる思考パターンを認識し、「80%の完成度で十分」という考え方を取り入れましょう。'
      },
      {
        title: '適切な境界設定と他者との健全な協力関係の構築',
        description: '他者への配慮は重要ですが、自分の限界を認識し、適切に「ノー」と言うスキルを身につけましょう。'
      },
      {
        title: '失敗を学習機会として捉える視点の転換',
        description: '失敗を恥ずかしいものではなく、成長のための貴重な学習機会として捉え直しましょう。'
      },
      {
        title: '自己受容と成長マインドセットの強化',
        description: '現在の自分を受け入れつつ、継続的な成長を楽しむマインドセットを育てましょう。'
      },
    ],
    suggestedJournalEntries: [
      {
        before: '私は完璧でなければ価値がない',
        after: '私は完璧でなくても成長し続ける価値ある存在だ',
        tags: ['完璧主義', '自己受容'],
      },
      {
        before: '失敗は恥ずかしくて避けるべきもの',
        after: '失敗は成長のための貴重な学習機会だ',
        tags: ['失敗', '学び', '成長'],
      },
    ],
  },
  categories: [
    {
      name: '自己受容',
      score: 6,
      description: '自分を受け入れる力'
    },
    {
      name: '挑戦力',
      score: 7,
      description: '新しいことに取り組む力'
    },
    {
      name: '関係構築',
      score: 8,
      description: '人との関係を築く力'
    },
    {
      name: '成長思考',
      score: 7,
      description: '成長し続ける思考力'
    }
  ],
  insights: [
    'あなたの完璧主義傾向は品質への強いこだわりを示しています',
    '他者への配慮が深く、チームでの協力関係を重視する傾向があります',
    '失敗を恐れる気持ちが成長の機会を制限している可能性があります',
    '自己受容を高めることで、より挑戦的な目標に取り組めるようになります'
  ],
  createdAt: new Date('2024-01-22'),
};

// ダミータグデータ
export const mockBeliefTags: BeliefTag[] = [
  { id: '1', name: '完璧主義', category: 'constraint', usageCount: 15, color: '#ef4444' },
  { id: '2', name: '自己受容', category: 'growth', usageCount: 12, color: '#10b981' },
  { id: '3', name: 'チームワーク', category: 'work', usageCount: 10, color: '#3b82f6' },
  { id: '4', name: '失敗', category: 'constraint', usageCount: 8, color: '#ef4444' },
  { id: '5', name: '成長', category: 'growth', usageCount: 14, color: '#10b981' },
  { id: '6', name: '学び', category: 'growth', usageCount: 9, color: '#10b981' },
  { id: '7', name: '人間関係', category: 'relationship', usageCount: 7, color: '#8b5cf6' },
  { id: '8', name: '挑戦', category: 'growth', usageCount: 6, color: '#10b981' },
];

// ダミートレンドデータ
export const mockBeliefTrends: BeliefTrend[] = [
  {
    period: '2024年1月',
    totalEntries: 12,
    positiveRatio: 0.75,
    topTags: ['完璧主義', '自己受容', '成長'],
    averageImpact: 7.2,
  },
  {
    period: '2023年12月',
    totalEntries: 8,
    positiveRatio: 0.625,
    topTags: ['チームワーク', '学び', '挑戦'],
    averageImpact: 6.8,
  },
  {
    period: '2023年11月',
    totalEntries: 10,
    positiveRatio: 0.7,
    topTags: ['失敗', '成長', '人間関係'],
    averageImpact: 6.9,
  },
];

// ダミーインスピレーションデータ
export const mockBeliefInspirations: BeliefInspiration[] = [
  {
    id: '1',
    beforeBelief: '私には十分な経験がないので意見を言う資格がない',
    afterBelief: '経験の浅さも新鮮な視点として価値があり、遠慮なく貢献できる',
    tags: ['自信', '貢献', '経験'],
    createdAt: new Date('2024-01-19'),
    helpfulCount: 23,
    category: '仕事・キャリア',
    isAnonymous: true,
  },
  {
    id: '2',
    beforeBelief: '一度決めたことは最後まで続けなければならない',
    afterBelief: '状況に応じて柔軟に方向転換することも賢明な判断だ',
    tags: ['柔軟性', '判断', '継続'],
    createdAt: new Date('2024-01-17'),
    helpfulCount: 18,
    category: '人生・価値観',
    isAnonymous: true,
  },
  {
    id: '3',
    beforeBelief: '他人に助けを求めるのは弱さの表れだ',
    afterBelief: '助けを求めることは自分の成長と相手との関係を深める勇気ある行動だ',
    tags: ['協力', '関係性', '成長'],
    createdAt: new Date('2024-01-15'),
    helpfulCount: 31,
    category: '人間関係',
    isAnonymous: true,
  },
];

// KPI計算用のヘルパー関数
export const calculateBeliefKPIs = () => {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const recentEntries = mockBeliefEntries.filter(entry => entry.createdAt >= thirtyDaysAgo);
  
  return {
    monthlyEntries: recentEntries.length,
    positiveRatio: Math.round((recentEntries.filter(entry => 
      entry.afterBelief.length > entry.beforeBelief.length
    ).length / recentEntries.length) * 100),
    topConstraintThemes: getTopConstraintThemes(),
    consecutiveDays: calculateConsecutiveDays(),
  };
};

const getTopConstraintThemes = () => {
  const themes = ['完璧主義', '他者配慮過多', '失敗回避'];
  return themes.map(theme => ({
    theme,
    count: Math.floor(Math.random() * 5) + 1,
  })).sort((a, b) => b.count - a.count);
};

const calculateConsecutiveDays = () => {
  // 簡易的な連続日数計算
  return Math.floor(Math.random() * 14) + 1;
};

// 週次ポジティブ比率データ（チャート用）
export const generateWeeklyPositivityData = (weeks: number = 12) => {
  return Array.from({ length: weeks }, (_, i) => ({
    week: `${weeks - i}週前`,
    ratio: Math.round((Math.random() * 0.4 + 0.5) * 100), // 50-90%
  })).reverse();
};

// 書き換え件数データ（チャート用）
export const generateWeeklyEntriesData = (weeks: number = 12) => {
  return Array.from({ length: weeks }, (_, i) => ({
    week: `${weeks - i}週前`,
    entries: Math.floor(Math.random() * 8) + 1, // 1-8件
  })).reverse();
};

// 進捗データ（トレンドページ用）
export const generateBeliefProgressData = (weeks: number = 8) => {
  return Array.from({ length: weeks }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (weeks - i - 1) * 7);
    
    return {
      week: `${date.getMonth() + 1}/${date.getDate()}`,
      entries: Math.floor(Math.random() * 5) + 2, // 2-6件
      positiveRatio: Math.round((Math.random() * 0.3 + 0.6) * 100), // 60-90%
      impact: Math.round((Math.random() * 2 + 6) * 10) / 10, // 6.0-8.0
    };
  });
};

// インスピレーションコンテンツ
export const mockInspirationContent = [
  {
    id: '1',
    title: '完璧主義を手放す勇気',
    before: '私は完璧でなければ価値がない',
    after: '私は完璧でなくても十分価値のある存在だ',
    category: '自己受容',
    likes: 42,
  },
  {
    id: '2', 
    title: '失敗から学ぶ力',
    before: '失敗は恥ずかしいことで避けるべきだ',
    after: '失敗は成長のための貴重な学習機会だ',
    category: '成長マインド',
    likes: 38,
  },
  {
    id: '3',
    title: 'チームワークの価値',
    before: '他人に頼むと迷惑をかけてしまう',
    after: 'チームで協力し合うことでより良い成果を生み出せる',
    category: '協力関係',
    likes: 35,
  },
];

// よく使うポジティブフレーム
export const positiveFrameworks = [
  {
    category: '自己受容',
    frames: [
      '私は完璧でなくても価値のある存在だ',
      '私の努力は結果に関係なく意味がある',
      '私は成長し続ける能力を持っている',
    ],
  },
  {
    category: '挑戦・成長',
    frames: [
      '失敗は成功への重要なステップだ',
      '新しい挑戦は私を成長させる機会だ',
      '困難は私の強さを育てるためにある',
    ],
  },
  {
    category: '人間関係',
    frames: [
      '私は愛され、尊重される価値がある',
      '他者との違いは豊かさをもたらす',
      '協力し合うことで相互に成長できる',
    ],
  },
  {
    category: '仕事・キャリア',
    frames: [
      '私のユニークな視点には価値がある',
      '継続的な学習が私の強みを増していく',
      '適切なバランスが持続可能な成果を生む',
    ],
  },
];

// 型のエクスポート
export type { BeliefAnalysisResult };