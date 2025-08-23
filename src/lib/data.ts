// メインダッシュボード・チーム管理用のダミーデータ

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  avatar?: string;
  joinDate: Date;
  lastActive: Date;
}

export interface CheckIn {
  id: string;
  userId: string;
  date: Date;
  goals: {
    planned: string[];
    completed: string[];
    blockers: string[];
  };
  metrics: {
    productivity: number; // 1-10
    satisfaction: number; // 1-10
    energy: number; // 1-10
    stress: number; // 1-10
  };
  notes: string;
  aiSuggestions?: string[];
  linkedBeliefId?: string;
}

export interface TeamKPI {
  metric: string;
  current: number;
  target: number;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
  description: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  tags: string[];
  author: string;
  createdAt: Date;
  updatedAt: Date;
  category: 'document' | 'faq' | 'guide' | 'template';
  priority: 'low' | 'medium' | 'high';
  viewCount: number;
}

// ダミーユーザーデータ
export const mockUsers: User[] = [
  {
    id: '1',
    name: '田中 太郎',
    email: 'tanaka@example.com',
    role: 'プロダクトマネージャー',
    department: 'プロダクト開発',
    avatar: '/avatars/01.png',
    joinDate: new Date('2023-01-15'),
    lastActive: new Date(),
  },
  {
    id: '2',
    name: '佐藤 花子',
    email: 'sato@example.com',
    role: 'シニアエンジニア',
    department: 'エンジニアリング',
    avatar: '/avatars/02.png',
    joinDate: new Date('2022-08-20'),
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '3',
    name: '鈴木 一郎',
    email: 'suzuki@example.com',
    role: 'デザイナー',
    department: 'デザイン',
    avatar: '/avatars/03.png',
    joinDate: new Date('2023-03-10'),
    lastActive: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: '4',
    name: '高橋 美咲',
    email: 'takahashi@example.com',
    role: 'マーケティングマネージャー',
    department: 'マーケティング',
    joinDate: new Date('2022-11-05'),
    lastActive: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
];

// ダミーチェックインデータ
export const mockCheckIns: CheckIn[] = [
  {
    id: '1',
    userId: '1',
    date: new Date(),
    goals: {
      planned: ['新機能のワイヤーフレーム作成', 'チームミーティングの準備', 'ユーザーテストの分析'],
      completed: ['新機能のワイヤーフレーム作成', 'チームミーティングの準備'],
      blockers: ['デザインツールのライセンス問題'],
    },
    metrics: {
      productivity: 8,
      satisfaction: 7,
      energy: 6,
      stress: 4,
    },
    notes: '今日は集中して作業できました。デザインツールの問題は明日解決予定です。',
    aiSuggestions: [
      '明日はユーザーテストの分析に集中しましょう',
      'デザインツールの問題について、IT部門に相談してみてください',
      'ストレスレベルが少し高めです。短い休憩を取ることをお勧めします',
    ],
  },
  {
    id: '2',
    userId: '1',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000),
    goals: {
      planned: ['プロトタイプのレビュー', 'ステークホルダーミーティング', 'ドキュメントの更新'],
      completed: ['プロトタイプのレビュー', 'ステークホルダーミーティング', 'ドキュメントの更新'],
      blockers: [],
    },
    metrics: {
      productivity: 9,
      satisfaction: 9,
      energy: 8,
      stress: 2,
    },
    notes: '非常に生産的な一日でした。全ての目標を達成できました。',
    aiSuggestions: [
      '素晴らしいパフォーマンスです！このペースを維持しましょう',
      '今日の成功要因を分析して、再現可能な戦略を立てましょう',
    ],
  },
];

// ダミーKPIデータ
export const mockTeamKPIs: TeamKPI[] = [
  {
    metric: 'コミットメント完了率',
    current: 87,
    target: 85,
    trend: 'up',
    changePercent: 12,
    description: '先週比で12%向上',
  },
  {
    metric: 'チーム平均満足度',
    current: 4.2,
    target: 4.0,
    trend: 'up',
    changePercent: 7.7,
    description: '5点満点中4.2点',
  },
  {
    metric: 'アクティブユーザー',
    current: 156,
    target: 160,
    trend: 'down',
    changePercent: -3.1,
    description: '今週は少し減少',
  },
  {
    metric: 'AI提案採用率',
    current: 73,
    target: 70,
    trend: 'up',
    changePercent: 18.7,
    description: '先月比で大幅改善',
  },
];

// ダミーナレッジデータ
export const mockKnowledgeItems: KnowledgeItem[] = [
  {
    id: '1',
    title: 'プロジェクト管理のベストプラクティス',
    content: 'プロジェクトを成功に導くための基本的なガイドラインと実践的な手法について説明します...',
    tags: ['プロジェクト管理', 'ベストプラクティス', 'チーム', '効率化'],
    author: '田中 太郎',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
    category: 'guide',
    priority: 'high',
    viewCount: 245,
  },
  {
    id: '2',
    title: 'コードレビューのチェックリスト',
    content: '品質の高いコードレビューを行うためのチェックポイントをまとめました...',
    tags: ['コードレビュー', '品質管理', 'エンジニアリング'],
    author: '佐藤 花子',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
    category: 'template',
    priority: 'medium',
    viewCount: 189,
  },
  {
    id: '3',
    title: 'デザインシステムの構築手順',
    content: '一貫性のあるデザインシステムを構築するための段階的なアプローチについて...',
    tags: ['デザイン', 'デザインシステム', 'UI/UX', 'ブランディング'],
    author: '鈴木 一郎',
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-15'),
    category: 'document',
    priority: 'high',
    viewCount: 156,
  },
];

// スパークライン用のダミー時系列データ
export const generateSparklineData = (days: number = 30): number[] => {
  const data: number[] = [];
  let current = Math.random() * 100;
  
  for (let i = 0; i < days; i++) {
    // ランダムウォーク風のデータ生成
    current += (Math.random() - 0.5) * 10;
    current = Math.max(0, Math.min(100, current)); // 0-100の範囲に制限
    data.push(Math.round(current));
  }
  
  return data;
};

// 月次データ（チャート用）
export const generateMonthlyData = () => {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月'];
  return months.map(month => ({
    month,
    commitment: Math.floor(Math.random() * 40) + 60, // 60-100
    completion: Math.floor(Math.random() * 30) + 50,  // 50-80
    satisfaction: (Math.random() * 2 + 3).toFixed(1), // 3.0-5.0
  }));
};

// 成果タイプ別データ
export const generateOutcomeData = () => {
  const types = ['プロダクト開発', 'プロセス改善', '学習・成長', 'チーム連携', 'その他'];
  return types.map(type => ({
    type,
    value: Math.floor(Math.random() * 50) + 10,
  }));
};

// モチベーション傾向データ
export const generateMotivationTrend = (weeks: number = 8) => {
  const data: Array<{ week: string; motivation: number }> = [];
  let currentLevel = 7; // 初期値
  
  for (let i = 0; i < weeks; i++) {
    currentLevel += (Math.random() - 0.5) * 2;
    currentLevel = Math.max(1, Math.min(10, currentLevel));
    
    data.push({
      week: `${weeks - i}週前`,
      motivation: Number(currentLevel.toFixed(1)),
    });
  }
  
  return data.reverse();
};

// AI提案データ
export const mockAISuggestions = [
  {
    id: '1',
    type: 'goal_optimization',
    title: 'より効果的な目標設定',
    message: '過去のデータから、午前中により重要なタスクを配置すると87%の確率で完了率が向上します。',
    priority: 'high',
    actionable: true,
  },
  {
    id: '2',
    type: 'wellbeing_alert',
    title: 'ストレス管理のアドバイス',
    message: 'ストレスレベルが平均より高くなっています。5分間の瞑想を試してみませんか？',
    priority: 'medium',
    actionable: true,
  },
  {
    id: '3',
    type: 'collaboration_insight',
    title: 'チームコラボレーションの機会',
    message: '佐藤さんと似た課題に取り組んでいます。情報共有をお勧めします。',
    priority: 'low',
    actionable: true,
  },
];