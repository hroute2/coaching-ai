import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { userGoals, currentBeliefs, focusArea, timeframe } = await request.json();

    if (!userGoals || !Array.isArray(userGoals)) {
      return NextResponse.json({ error: 'ユーザーの目標が必要です' }, { status: 400 });
    }

    const systemPrompt = `あなたは経験豊富なライフコーチです。ユーザーの目標と現在の信念を分析し、パーソナライズされたインサイトと提案を提供してください。

回答は以下のJSON形式で返してください:
{
  "insights": [
    {
      "id": "insight_1",
      "title": "インサイトのタイトル",
      "description": "具体的な説明とアドバイス",
      "category": "goal-alignment | belief-improvement | action-recommendation | mindset-shift",
      "priority": "high | medium | low",
      "actionable": true/false
    }
  ],
  "summary": "全体的な分析サマリー",
  "timestamp": "${new Date().toISOString()}"
}

カテゴリーの説明:
- goal-alignment: 目標との整合性
- belief-improvement: 信念の改善
- action-recommendation: 具体的なアクション提案
- mindset-shift: マインドセットの転換

優先度は重要度に応じて設定してください。actionableは実行可能な具体的提案かどうかを示します。`;

    const userPrompt = `
ユーザーの目標:
${userGoals.map((goal, index) => `${index + 1}. ${goal}`).join('\n')}

現在の信念:
${currentBeliefs?.length > 0 
  ? currentBeliefs.map((belief: any, index: number) => 
      `${index + 1}. ${belief.belief} (カテゴリー: ${belief.category}, 影響度: ${belief.impact}/10)`
    ).join('\n')
  : '信念データなし'
}

フォーカス領域: ${focusArea}
タイムフレーム: ${timeframe}

この情報を基に、5つの個人的なインサイトと提案を生成してください。各インサイトは具体的で実行可能なものにしてください。`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 2000,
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
        insights: [
          {
            id: 'fallback_1',
            title: '目標の再確認',
            description: 'あなたの目標を定期的に見直し、現在の行動が目標達成に向けて進んでいるかを確認しましょう。',
            category: 'goal-alignment',
            priority: 'medium',
            actionable: true
          }
        ],
        summary: 'インサイト生成中にエラーが発生しました。基本的な提案をお送りします。',
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    console.error('インサイト生成エラー:', error);
    return NextResponse.json(
      { error: 'インサイト生成中にエラーが発生しました' },
      { status: 500 }
    );
  }
}