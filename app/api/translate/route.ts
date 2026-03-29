import { NextRequest, NextResponse } from 'next/server';
import { translateWithZhipu } from '@/lib/zhipu/translate';

export async function POST(request: NextRequest) {
  try {
    const { text, source_lang, target_lang } = await request.json();

    if (!text || !source_lang || !target_lang) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await translateWithZhipu({ text, source_lang, target_lang });
    return NextResponse.json(result);
  } catch (error) {
    console.error('Translate error:', error);
    return NextResponse.json({ error: 'Translation failed' }, { status: 500 });
  }
}