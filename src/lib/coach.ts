// コーチングモジュール用のダミーデータ

export interface ChatMessage {
  id: string;
  threadId: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
  type: 'text' | 'suggestion' | 'commitment' | 'reflection';
  metadata?: {
    citations?: Array<{
      title: string;
      source: string;
      url?: string;
    }>;
    relatedBeliefs?: string[];
    suggestedActions?: string[];
  };
}

export interface ChatThread {
  id: string;
  userId: string;
  title: string;
  description?: string;
  tags: string[];
  status: 'active' | 'resolved' | 'paused' | 'archived';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
  updatedAt: Date;
  lastMessageAt: Date;
  messageCount: number;
  isPublic: boolean;
  linkedCheckInId?: string;
  linkedBeliefId?: string;
  aiPersonality: 'factual' | 'empathetic' | 'challenging' | 'collaborative';
}

export interface CoachingTemplate {
  id: string;
  category: 'how_questions' | 'review' | 'one_on_one' | 'obstacle_breakthrough' | 'reflection_to_learning';
  title: string;
  description: string;
  template: string;
  tags: string[];
  usageCount: number;
  author: string;
  isSystem: boolean;
  createdAt: Date;
}

export interface CoachingSuggestion {
  id: string;
  type: 'how_question' | 'related_knowledge' | 'next_action' | 'conversation_summary';
  title: string;
  content: string;
  priority: number;
  relatedThreadId?: string;
  citations?: Array<{
    title: string;
    source: string;
  }>;
}

export interface CoachSettings {
  personality: 'factual' | 'empathetic' | 'challenging' | 'collaborative';
  tone: 'formal' | 'casual' | 'professional';
  depthLevel: number; // 1-5
  citationMode: 'always' | 'when_relevant' | 'minimal';
  suggestionGranularity: 'high' | 'medium' | 'low';
}

// ダミーチャットスレッド
export const mockChatThreads: ChatThread[] = [
  {
    id: '1',
    userId: '1',
    title: 'プロジェクト管理の効率化について',
    description: '複数のプロジェクトを同時進行する際の優先順位付けと時間管理について相談',
    tags: ['プロジェクト管理', '時間管理', '効率化'],
    status: 'active',
    priority: 'high',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-22'),
    lastMessageAt: new Date('2024-01-22'),
    messageCount: 12,
    isPublic: false,
    aiPersonality: 'collaborative',
  },
  {
    id: '2',
    userId: '1',
    title: 'チームコミュニケーションの改善',
    description: '異なる部門との連携を円滑にするためのアプローチを検討',
    tags: ['コミュニケーション', 'チーム', '連携'],
    status: 'resolved',
    priority: 'medium',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-18'),
    lastMessageAt: new Date('2024-01-18'),
    messageCount: 8,
    isPublic: true,
    linkedBeliefId: '2',
    aiPersonality: 'empathetic',
  },
  {
    id: '3',
    userId: '1',
    title: '新しい技術への取り組み方',
    description: 'React 19の導入に向けた学習計画と実装戦略について',
    tags: ['技術学習', 'React', '実装戦略'],
    status: 'paused',
    priority: 'low',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-12'),
    lastMessageAt: new Date('2024-01-12'),
    messageCount: 5,
    isPublic: false,
    aiPersonality: 'factual',
  },
];

// ダミーチャットメッセージ
export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    threadId: '1',
    sender: 'user',
    content: 'こんにちは。最近、複数のプロジェクトを同時に管理することが多くなり、どのように優先順位をつけて効率的に進めれば良いか悩んでいます。何かアドバイスをいただけますか？',
    timestamp: new Date('2024-01-20T09:00:00'),
    type: 'text',
  },
  {
    id: '2',
    threadId: '1',
    sender: 'ai',
    content: 'こんにちは！複数プロジェクトの管理は確かに挑戦的ですね。まず、現在の状況を整理しましょう。\n\n**優先順位付けの基本的なアプローチ：**\n\n1. **緊急度 × 重要度マトリックス**で各プロジェクトを分類\n2. **ステークホルダーの期待値**と**ビジネスインパクト**を評価\n3. **依存関係**を明確にする\n\n具体的には：\n- どのくらいの数のプロジェクトを同時に管理されていますか？\n- それぞれのプロジェクトの期限や規模はいかがですか？\n- チームメンバーのリソース配分はどのような状況でしょうか？\n\nこれらの情報をお聞かせいただければ、より具体的なアドバイスができます。',
    timestamp: new Date('2024-01-20T09:05:00'),
    type: 'text',
    metadata: {
      citations: [
        {
          title: 'プロジェクト管理のベストプラクティス',
          source: 'ナレッジベース',
        },
      ],
    },
  },
  {
    id: '3',
    threadId: '1',
    sender: 'user',
    content: '現在3つのプロジェクトを担当しています：\n1. 新機能のプロトタイプ開発（期限：来月末）\n2. 既存システムの改善（継続的なタスク）\n3. チーム効率化ツールの検討（期限：今月末）\n\nチームは5人で、それぞれ専門分野が異なります。特に、今月末の期限が迫っているツール検討が思うように進んでいません。',
    timestamp: new Date('2024-01-20T09:15:00'),
    type: 'text',
  },
  {
    id: '4',
    threadId: '1',
    sender: 'ai',
    content: '詳しい情報をありがとうございます。現在の状況を分析すると、**チーム効率化ツールの検討**が最優先事項として浮かび上がります。\n\n**即座に実行できるアクション：**\n\n🎯 **今週の焦点**\n- チーム効率化ツール検討に **60%の時間** を割り当て\n- 他のプロジェクトは **維持レベル** で管理\n\n🔄 **効率化の具体的手順**\n1. **時間ブロック法**：午前中の2時間をツール検討専用に\n2. **チーム分業**：各メンバーに1つずつツール候補を割り当てて調査\n3. **決定フレームワーク**：評価基準を明確にして迅速な意思決定\n\n**質問があります：**\n- なぜツール検討が遅れているとお考えですか？\n- チームメンバーの中で、このタスクに最も適している人はいますか？',
    timestamp: new Date('2024-01-20T09:20:00'),
    type: 'suggestion',
    metadata: {
      suggestedActions: [
        'チーム効率化ツール検討に集中する',
        '時間ブロック法を導入する',
        'チームメンバーに調査タスクを分散する',
      ],
    },
  },
];

// ダミーコーチングテンプレート
export const mockCoachingTemplates: CoachingTemplate[] = [
  {
    id: '1',
    category: 'how_questions',
    title: '問題解決のためのHOW質問',
    description: '具体的なアクションを引き出すための質問テンプレート',
    template: '【現状】\n{current_situation}\n\n【目標】\n{desired_outcome}\n\n【HOW質問】\n- この状況を改善するために、具体的にどのような行動を取れますか？\n- 過去に似た状況でうまくいった方法はありますか？\n- 誰に相談または協力を求めることができますか？\n- 最初の一歩として、今日できることは何ですか？',
    tags: ['HOW質問', '問題解決', 'アクション'],
    usageCount: 45,
    author: 'システム',
    isSystem: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    category: 'review',
    title: '週次振り返りテンプレート',
    description: '1週間の成果と学びを整理するためのガイド',
    template: '【今週の成果】\n- 達成できたこと：\n- 学んだこと：\n- 感謝したいこと：\n\n【改善点】\n- うまくいかなかったこと：\n- その原因：\n- 次回への活かし方：\n\n【来週の目標】\n- 重要度の高い3つの目標：\n- それぞれの具体的なアクション：',
    tags: ['振り返り', '学習', '目標設定'],
    usageCount: 38,
    author: 'システム',
    isSystem: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '3',
    category: 'obstacle_breakthrough',
    title: '障害突破のための思考整理',
    description: '困難な状況を乗り越えるためのフレームワーク',
    template: '【現在の障害】\n{obstacle_description}\n\n【思考の整理】\n1. この障害の本質的な問題は何ですか？\n2. 自分でコントロールできることは何ですか？\n3. コントロールできないことは何ですか？\n\n【突破のためのアプローチ】\n- リソース（人・時間・技術）：\n- 代替案：\n- 支援を求められる人：\n- 学ぶべきスキル：',
    tags: ['障害突破', '問題解決', '思考整理'],
    usageCount: 29,
    author: 'システム',
    isSystem: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '4',
    category: 'one_on_one',
    title: '1on1準備テンプレート',
    description: '効果的な1on1ミーティングのための準備シート',
    template: '【部下からの質問・相談事項】\n- \n\n【マネージャーから確認したいこと】\n- 現在の業務の進捗と課題\n- モチベーションやエネルギーレベル\n- キャリア目標と成長への関心\n- サポートが必要な領域\n\n【アクションアイテム】\n- \n\n【次回までのフォローアップ】\n- ',
    tags: ['1on1', 'マネジメント', '準備'],
    usageCount: 22,
    author: 'システム',
    isSystem: true,
    createdAt: new Date('2024-01-01'),
  },
];

// ダミーAIサジェスト
export const mockCoachingSuggestions: CoachingSuggestion[] = [
  {
    id: '1',
    type: 'how_question',
    title: 'より深い洞察のために',
    content: 'この状況で、どのような小さな実験から始められますか？',
    priority: 1,
  },
  {
    id: '2',
    type: 'related_knowledge',
    title: '関連するナレッジ',
    content: 'プロジェクト管理のベストプラクティスに、類似の事例があります',
    priority: 2,
    citations: [
      {
        title: 'アジャイル手法による優先順位付け',
        source: 'ナレッジベース',
      },
    ],
  },
  {
    id: '3',
    type: 'next_action',
    title: '具体的な次のステップ',
    content: '今日中にチームメンバーと30分のミーティングを設定してみませんか？',
    priority: 3,
  },
];

// デフォルトコーチング設定
export const defaultCoachSettings: CoachSettings = {
  personality: 'collaborative',
  tone: 'professional',
  depthLevel: 3,
  citationMode: 'when_relevant',
  suggestionGranularity: 'medium',
};

// スレッドサマリー生成（ダミー）
export const generateThreadSummary = (threadId: string) => {
  const summaries = [
    '複数プロジェクトの優先順位付けについて議論。時間ブロック法とチーム分業による効率化戦略を検討中。',
    'チーム間コミュニケーション改善のためのアプローチを整理。定期的な情報共有と相互理解の重要性を確認。',
    '新技術導入の学習計画を策定。段階的なアプローチと実践的な応用を組み合わせた戦略を提案。',
  ];
  
  const index = parseInt(threadId) % summaries.length;
  return summaries[index];
};

// HOW質問生成関数
export const generateHowQuestions = (context: string) => {
  const questions = [
    'この状況を改善するために、具体的にどのような行動を取れますか？',
    '過去に似た状況でうまくいった方法はありますか？',
    '誰に相談または協力を求めることができますか？',
    '最初の一歩として、今日できることは何ですか？',
    'この課題を小さな部分に分けるとしたら、どのように分割しますか？',
    'もし制約がなかったら、どのようにアプローチしますか？',
    '成功した場合、どのような状況になっているでしょうか？',
  ];
  
  // コンテキストに基づいてランダムに3-4個選択
  const shuffled = questions.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3 + Math.floor(Math.random() * 2));
};

// チャット統計データ
export const getChatStatistics = () => ({
  totalThreads: mockChatThreads.length,
  activeThreads: mockChatThreads.filter(t => t.status === 'active').length,
  totalMessages: mockChatMessages.length,
  averageMessagesPerThread: Math.round(mockChatMessages.length / mockChatThreads.length),
  topTags: getTopChatTags(),
  responseTime: '平均 2分以内',
});

const getTopChatTags = () => {
  const allTags = mockChatThreads.flatMap(thread => thread.tags);
  const tagCounts = allTags.reduce((acc, tag) => {
    acc[tag] = (acc[tag] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(tagCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([tag, count]) => ({ tag, count }));
};