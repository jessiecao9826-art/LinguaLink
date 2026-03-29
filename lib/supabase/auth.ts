import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { supabase } from './client';

export async function getAuthUser(request: NextRequest) {
  const cookieStr = request.headers.get('cookie') || '';
  const token = cookieStr.split(';').find(c => c.trim().startsWith('sb-access-token='))?.split('=')[1];
  if (!token) return null;

  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return null;
  return user;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signUp(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}