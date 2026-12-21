import 'server-only';
import { cookies } from 'next/headers';

export type Flash = { t: 'ok' | 'err'; m: string };

/** Pesan satu-kali (disimpan di cookie pendek, dihapus oleh <ClearFlash/> di browser). */
export async function setFlash(t: Flash['t'], m: string) {
  (await cookies()).set('flash', encodeURIComponent(JSON.stringify({ t, m })), {
    path: '/',
    maxAge: 60,
    sameSite: 'lax',
  });
}

export async function readFlash(): Promise<Flash | null> {
  const v = (await cookies()).get('flash')?.value;
  if (!v) return null;
  try {
    const f = JSON.parse(decodeURIComponent(v)) as Flash;
    return f && typeof f.m === 'string' && (f.t === 'ok' || f.t === 'err') ? f : null;
  } catch {
    return null;
  }
}
