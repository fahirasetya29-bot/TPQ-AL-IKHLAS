import 'server-only';
import { createHash, createHmac, pbkdf2Sync, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// ---------- Password: PBKDF2-HMAC-SHA256 (format sama dengan versi Java: pbkdf2$iter$salt$hash) ----------
const ITER = 120_000;

export function hashPassword(pw: string): string {
  const salt = randomBytes(16);
  const h = pbkdf2Sync(pw, salt, ITER, 32, 'sha256');
  return `pbkdf2$${ITER}$${salt.toString('base64')}$${h.toString('base64')}`;
}

export function verifyPassword(pw: string, stored: string): boolean {
  try {
    const p = stored.split('$');
    if (p.length !== 4 || p[0] !== 'pbkdf2') return false;
    const want = Buffer.from(p[3], 'base64');
    const got = pbkdf2Sync(pw, Buffer.from(p[2], 'base64'), parseInt(p[1], 10), want.length, 'sha256');
    return got.length === want.length && timingSafeEqual(got, want);
  } catch {
    return false;
  }
}

// ---------- Sesi: cookie bertanda-tangan (HMAC), tanpa penyimpanan di server ----------
const COOKIE = 'tpq_session';
const IDLE_S = 8 * 3600;

function secret(): string {
  const s = process.env.SESSION_SECRET?.trim();
  if (s) return s;
  const k = process.env.SUPABASE_SECRET_KEY?.trim();
  if (!k) throw new Error('Atur SESSION_SECRET (atau SUPABASE_SECRET_KEY) untuk menandatangani sesi.');
  return createHash('sha256').update('tpq-session:' + k).digest('hex');
}

const sign = (data: string) => createHmac('sha256', secret()).update(data).digest('base64url');

type Payload = { u: string; id: string; exp: number };

function buatToken(u: string, id: string): string {
  const body = Buffer.from(JSON.stringify({ u, id, exp: Math.floor(Date.now() / 1000) + IDLE_S } satisfies Payload)).toString('base64url');
  return `${body}.${sign(body)}`;
}

function bacaToken(t: string | undefined): Payload | null {
  if (!t) return null;
  const [body, sig] = t.split('.');
  if (!body || !sig) return null;
  const want = sign(body);
  if (sig.length !== want.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(want))) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as Payload;
    return p.exp > Date.now() / 1000 ? p : null;
  } catch {
    return null;
  }
}

export async function getAdmin(): Promise<{ username: string; id: string } | null> {
  const p = bacaToken((await cookies()).get(COOKIE)?.value);
  return p ? { username: p.u, id: p.id } : null;
}

/** Wajib login admin; bila tidak, arahkan ke /login. Panggil di setiap halaman dan aksi admin. */
export async function requireAdmin() {
  const a = await getAdmin();
  if (!a) redirect('/login');
  return a;
}

export async function mulaiSesi(username: string, id: string) {
  (await cookies()).set(COOKIE, buatToken(username, id), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: IDLE_S,
  });
}

export async function akhiriSesi() {
  (await cookies()).delete(COOKIE);
}
