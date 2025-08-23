import { NextRequest, NextResponse } from 'next/server';
import { generateBeliefTransformation } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { beforeBelief, context = '', category = '' } = body;

    if (!beforeBelief) {
      return NextResponse.json(
        { error: '変換前の信念が必要です' },
        { status: 400 }
      );
    }

    const transformation = await generateBeliefTransformation(
      beforeBelief,
      context,
      category
    );

    return NextResponse.json({
      ...transformation,
      originalBelief: beforeBelief,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('Belief Transformation API Error:', error);
    return NextResponse.json(
      { error: '信念変換の生成に失敗しました' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'Belief Transformation API is running',
    description: '制限的な信念を前向きな信念に変換するAPIエンドポイント'
  });
}