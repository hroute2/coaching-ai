import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { thoughts, emotions, behaviors, perspectives, goals } = await request.json();

    if (!thoughts || !emotions || !behaviors) {
      return NextResponse.json(
        { error: '思考、感情、行動の入力項目が必要です' },
        { status: 400 }
      );
    }

    const systemPrompt = `あなたは認知行動療法と深層心理学の専門家です。ユーザーの思考・感情・行動パターンから、その根底にある深い信念（コアビリーフ）を特定することが使命です。

信念分析の手順:
1. 表面的な思考パターンから、より深い「なぜそう考えるのか」を探る
2. 感情反応から、その感情を生み出している根本的な価値観や世界観を特定
3. 行動パターンから、その行動を駆動している内的な信念体系を推測
4. これらを統合して、人生や自己に関する根本的な信念を特定

特定すべき信念の種類:
- 自己概念に関する信念（自己価値、能力、存在意義など）
- 他者・関係性に関する信念（信頼、愛情、承認など）
- 世界・環境に関する信念（安全性、公平性、可能性など）
- 成功・失敗に関する信念（努力、才能、運など）
- 変化・成長に関する信念（学習、適応、可能性など）

以下のJSON形式で回答してください:
{
  "identifiedBeliefs": [
    {
      "belief": "「私は○○である」「○○すべきだ」「世界は○○だ」という形の根本的な信念",
      "category": "empowering | limiting | neutral",
      "impact": "high | medium | low",
      "evidence": "この信念を示す具体的な証拠（思考・感情・行動から）",
      "description": "この信念がどのように形成され、現在の生活にどう影響しているか",
      "rootCause": "この信念が生まれた可能性のある原因や経験"
    }
  ],
  "beliefConnections": [
    {
      "primaryBelief": "主要な信念",
      "relatedBeliefs": ["関連する信念のリスト"],
      "reinforcementLoop": "この信念がどのように自己強化されているか"
    }
  ],
  "overallAssessment": {
    "score": 1-10,
    "summary": "信念システム全体の評価",
    "coreTheme": "最も影響の大きな信念のテーマ",
    "strengths": ["目標達成を支援する信念や思考パターン"],
    "limitations": ["成長や達成を阻害している信念や思考パターン"]
  },
  "recommendations": [
    {
      "currentBelief": "現在の制限的な信念（具体的に）",
      "suggestedBelief": "推奨する新しい信念（具体的に）",
      "rationale": "なぜこの変換が必要で効果的なのか",
      "transitionSteps": ["段階的な信念変換のステップ"],
      "practiceExercises": ["新しい信念を定着させるための具体的な実践方法"]
    }
  ],
  "timestamp": "${new Date().toISOString()}"
}

重要: 表面的な症状ではなく、根本的な信念を特定してください。「忙しい」「ストレス」などではなく、「私は完璧でなければ価値がない」「失敗は恥ずかしいものだ」「他人に迷惑をかけてはいけない」といった深いレベルの信念を見つけてください。`;

    const userPrompt = `
【分析対象のユーザー情報】
目標: ${goals?.length ? goals.join(', ') : '特に設定なし'}

【思考パターンの詳細】
${thoughts}

【感情の傾向と反応パターン】
${emotions}

【実際の行動・習慣・選択】
${behaviors}

【分析指示】
上記の情報から以下を深く分析してください：

1. この人の思考パターンの背後にある「自分自身」「他者」「世界」に対する根本的な信念は何か？
2. なぜこのような感情を感じるのか？その感情を生み出している価値観や世界観は？
3. なぜこのような行動を取るのか？その行動を駆動している内的な信念体系は？
4. これらの表面的な症状から推測される、この人の人生観・自己概念・関係性の捉え方は？

特に重要：
- 「〜すべきだ」「〜でなければならない」という義務的信念
- 「私は〜な人間だ」という自己定義
- 「〜は危険だ/安全だ」という世界認識
- 「〜しないと〜になる」という因果関係の信念

表面的な状況説明ではなく、その根底にある深い信念構造を特定してください。`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('AI応答が空です');
    }

    try {
      const result = JSON.parse(content);
      return NextResponse.json(result);
    } catch (parseError) {
      console.error('JSON解析エラー:', parseError);
      console.error('AI応答:', content);
      
      // フォールバック応答
      return NextResponse.json({
        identifiedBeliefs: [
          {
            belief: '入力内容から信念を分析中...',
            category: 'neutral',
            impact: 'medium',
            description: '分析を再試行してください'
          }
        ],
        overallAssessment: {
          score: 5,
          summary: '分析中にエラーが発生しました。再度お試しください。',
          strengths: ['詳細な自己分析を行っている'],
          limitations: ['分析結果の生成に問題がありました']
        },
        recommendations: [
          {
            currentBelief: '分析エラー',
            suggestedBelief: '再度分析を実行してください',
            rationale: 'システムエラーが発生しました',
            actionSteps: ['フォームを再度送信してください']
          }
        ],
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    console.error('信念分析エラー:', error);
    return NextResponse.json(
      { error: '信念分析中にエラーが発生しました' },
      { status: 500 }
    );
  }
}