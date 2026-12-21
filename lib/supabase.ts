import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const BUCKET_PUBLIK = 'publik';
export const BUCKET_PRIVAT = 'pendaftar';

let client: SupabaseClient | null = null;

/** Klien Supabase (hanya di server, memakai secret key). */
export function sb(): SupabaseClient {
  if (client) return client;
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
  const key = process.env.SUPABASE_SECRET_KEY?.trim();
  if (!url || !key) throw new Error('Atur SUPABASE_URL dan SUPABASE_SECRET_KEY di environment variable.');
  if (!url.startsWith('https://') && !url.startsWith('http://localhost') && !url.startsWith('http://127.0.0.1'))
    throw new Error('SUPABASE_URL harus diawali https://');
  client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}
