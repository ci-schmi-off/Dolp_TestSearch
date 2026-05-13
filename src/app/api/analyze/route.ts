import { NextRequest, NextResponse } from 'next/server';
import { runDolpAnalysis } from '@/modules/dolp-core';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, context } = body;

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'Bitte gib einen Text zur Analyse an.' },
        { status: 400 }
      );
    }

    if (content.trim().length < 10) {
      return NextResponse.json(
        { error: 'Text muss mindestens 10 Zeichen lang sein.' },
        { status: 400 }
      );
    }

    const result = await runDolpAnalysis(content, typeof context === 'string' ? context : undefined);
    return NextResponse.json(result);
  } catch (error) {
    console.error('DOLP Analysis Error:', error);
    const message = error instanceof Error ? error.message : 'Analyse fehlgeschlagen. Bitte versuche es erneut.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
