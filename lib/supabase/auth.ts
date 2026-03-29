import { NextRequest } from 'next/server';
import { supabase } from './client';

export async function getAuthUser(request: NextRequest) {
  // Parse cookies manually and get the access token
  const cookies = Object.fromEntries(
    request.headers.get('cookie')?.split('; ').map(c => {
      const [k, ...v] = c.split('=');
      return [k, v.join('=')];
    }) || []
  );
  const token = cookies['sb-access-token'];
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