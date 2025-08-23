import { NextRequest, NextResponse } from 'next/server';
import { generateChatResponse, generateCoachingResponse, type ChatMessage } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      message, 
      conversationHistory = [], 
      type = 'coaching',
      userProfile = {}
    } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'メッセージが必要です' },
        { status: 400 }
      );
    }

    let response: string;

    if (type === 'coaching') {
      // コーチング用の応答生成
      response = await generateCoachingResponse(
        message,
        conversationHistory,
        userProfile
      );
    } else {
      // 一般的なチャット応答
      const messages: ChatMessage[] = [
        ...conversationHistory,
        { role: 'user', content: message }
      ];
      response = await generateChatResponse(messages);
    }

    return NextResponse.json({
      message: response,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('AI Chat API Error:', error);
    return NextResponse.json(
      { error: 'AI応答の生成に失敗しました' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'AI Chat API is running',
    models: ['gpt-4', 'gpt-3.5-turbo'],
    features: ['coaching', 'general_chat', 'belief_transformation']
  });
}