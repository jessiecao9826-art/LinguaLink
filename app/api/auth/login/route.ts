import { NextRequest, NextResponse } from 'next/server';
import { signIn } from '@/lib/supabase/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    const data = await signIn(email, password);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Login failed' }, { status: 400 });
  }
}