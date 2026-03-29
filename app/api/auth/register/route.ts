import { NextRequest, NextResponse } from 'next/server';
import { signUp } from '@/lib/supabase/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    const data = await signUp(email, password);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Signup failed' }, { status: 400 });
  }
}