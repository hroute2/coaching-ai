import OpenAI from 'openai';

// OpenAI クライアントの初期化
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL || undefined,
});

// デフォルト設定
const DEFAULT_MODEL = process.env.OPENAI_MODEL || 'gpt-4';
const DEFAULT_MAX_TOKENS = parseInt(process.env.OPENAI_MAX_TOKENS || '2000');
const DEFAULT_TEMPERATURE = parseFloat(process.env.OPENAI_TEMPERATURE || '0.7');

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatCompletionOptions {
  model?: string;
  maxTokens?: number;
  temperature?: number;
  systemPrompt?: string;
}

/**
 * ChatGPT APIを使用してチャット応答を生成
 */
export async function generateChatResponse(
  messages: ChatMessage[],
  options: ChatCompletionOptions = {}
): Promise<string> {
  try {
    const {
      model = DEFAULT_MODEL,
      maxTokens = DEFAULT_MAX_TOKENS,
      temperature = DEFAULT_TEMPERATURE,
      systemPrompt
    } = options;

    // システムプロンプトがある場合は先頭に追加
    const finalMessages: ChatMessage[] = systemPrompt
      ? [{ role: 'system', content: systemPrompt }, ...messages]
      : messages;

    const response = await openai.chat.completions.create({
      model,
      messages: finalMessages,
      max_tokens: maxTokens,
      temperature,
      stream: false,
    });

    return response.choices[0]?.message?.content || '';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('AIからの応答の生成に失敗しました');
  }
}

/**
 * ストリーミングチャット応答を生成
 */
export async function* generateStreamingChatResponse(
  messages: ChatMessage[],
  options: ChatCompletionOptions = {}
): AsyncGenerator<string, void, unknown> {
  try {
    const {
      model = DEFAULT_MODEL,
      maxTokens = DEFAULT_MAX_TOKENS,
      temperature = DEFAULT_TEMPERATURE,
      systemPrompt
    } = options;

    const finalMessages: ChatMessage[] = systemPrompt
      ? [{ role: 'system', content: systemPrompt }, ...messages]
      : messages;

    const stream = await openai.chat.completions.create({
      model,
      messages: finalMessages,
      max_tokens: maxTokens,
      temperature,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        yield content;
      }
    }
  } catch (error) {
    console.error('OpenAI API Streaming Error:', error);
    throw new Error('AIからのストリーミング応答の生成に失敗しました');
  }
}

/**
 * 信念変換のためのAIアシスト
 */
export async function generateBeliefTransformation(
  beforeBelief: string,
  context: string = '',
  category: string = ''
): Promise<{
  afterBelief: string;
  explanation: string;
  actionSteps: string[];
}> {
  const systemPrompt = `
あなたは専門的なコーチングAIです。ユーザーの制限的な信念を建設的で前向きな信念に変換することを支援します。

以下のガイドラインに従って回答してください：
1. 元の信念の本質を理解し、ポジティブな視点に変換する
2. 実現可能で具体的なアクションステップを提案する
3. 共感的で supportive なトーンを保つ
4. 日本語で回答する

回答は以下のJSON形式で提供してください：
{
  "afterBelief": "変換後の信念",
  "explanation": "変換の理由と根拠",
  "actionSteps": ["具体的なアクション1", "具体的なアクション2", "具体的なアクション3"]
}
`;

  const userPrompt = `
【変換前の信念】: ${beforeBelief}
【カテゴリ】: ${category}
【背景・文脈】: ${context}

この制限的な信念を前向きで建設的な信念に変換してください。
`;

  try {
    const response = await generateChatResponse(
      [{ role: 'user', content: userPrompt }],
      { systemPrompt, temperature: 0.8 }
    );

    const parsed = JSON.parse(response);
    return {
      afterBelief: parsed.afterBelief || '',
      explanation: parsed.explanation || '',
      actionSteps: parsed.actionSteps || [],
    };
  } catch (error) {
    console.error('Belief transformation error:', error);
    throw new Error('信念変換の生成に失敗しました');
  }
}

/**
 * コーチング会話のためのAIアシスト
 */
export async function generateCoachingResponse(
  userMessage: string,
  conversationHistory: ChatMessage[] = [],
  userProfile: {
    name?: string;
    goals?: string[];
    challenges?: string[];
    recentCheckIns?: any[];
    recentBeliefAnalyses?: any[];
    recentBeliefEntries?: any[];
    totalBeliefAnalyses?: number;
    totalBeliefEntries?: number;
  } = {}
): Promise<string> {
  // 信念分析結果のサマリーを作成
  const beliefAnalysisSummary = userProfile.recentBeliefAnalyses?.length 
    ? userProfile.recentBeliefAnalyses.map(analysis => 
        `スコア: ${analysis.score}/10, 効果的信念: ${analysis.empoweringBeliefs}件, 制限的信念: ${analysis.limitingBeliefs}件${
          analysis.keyBeliefs?.length ? ', 主要信念: ' + analysis.keyBeliefs.join(', ') : ''
        }`
      ).join(' | ')
    : '分析データなし';

  // 信念エントリーのサマリーを作成
  const beliefEntriesSummary = userProfile.recentBeliefEntries?.length
    ? userProfile.recentBeliefEntries.map(entry => 
        `"${entry.title}" (感情的影響度: ${entry.emotionalImpact}/10, 実践頻度: ${entry.practiceFrequency})`
      ).join(' | ')
    : 'エントリーなし';

  // チェックインのサマリーを作成
  const checkInsSummary = userProfile.recentCheckIns?.length
    ? userProfile.recentCheckIns.map(checkin =>
        `${checkin.date}: 生産性${checkin.productivity}/10, 満足度${checkin.satisfaction}/10, エネルギー${checkin.energy}/10, ストレス${checkin.stress}/10${
          checkin.blockers ? `, 課題: ${checkin.blockers}` : ''
        }`
      ).join(' | ')
    : 'チェックインなし';

  const systemPrompt = `
あなたは経験豊富なプロフェッショナルコーチです。ユーザーの成長と目標達成を支援します。

コーチングスタイル：
- 質問を通じてユーザーの内省を促進する
- 判断せずに共感的にサポートする  
- 具体的で実行可能なアドバイスを提供する
- ユーザーの強みを認識し、活用方法を提案する
- ユーザーの信念システムの変化パターンを理解し、個別化したアドバイスを提供する
- 日本語で自然な会話を行う

【ユーザープロフィール】
■ 基本情報:
- 名前: ${userProfile.name || '未設定'}
- 目標: ${userProfile.goals?.join(', ') || '未設定'}
- 課題: ${userProfile.challenges?.join(', ') || '未設定'}

■ 活動状況:
- 最近のチェックイン: ${checkInsSummary}

■ 信念システムの状況:
- 総信念分析回数: ${userProfile.totalBeliefAnalyses || 0}回
- 総信念エントリー数: ${userProfile.totalBeliefEntries || 0}件
- 最近の分析結果: ${beliefAnalysisSummary}
- 最近の信念改善取り組み: ${beliefEntriesSummary}

【コーチングの指針】
上記の包括的なユーザー情報を踏まえて：
1. チェックインデータから現在の状態（生産性、満足度、エネルギー、ストレス）を把握する
2. ユーザーの現在の信念システムの強み・課題を理解する
3. 過去の改善パターンから効果的なアプローチを推測する
4. 具体的で実践可能なアクションを、ユーザーの実践頻度傾向に合わせて提案する
5. 感情的影響度の高い信念への取り組みを優先的にサポートする
6. 制限的信念が多い場合は、段階的なアプローチを提案する
7. チェックインで報告された課題・ブロッカーと信念システムの関連性を分析する
8. ユーザーの目標達成状況を考慮したパーソナライズされたアドバイスを提供する
`;

  const messages: ChatMessage[] = [
    ...conversationHistory,
    { role: 'user', content: userMessage }
  ];

  return await generateChatResponse(messages, {
    systemPrompt,
    temperature: 0.8,
    maxTokens: 1000
  });
}

export { openai };