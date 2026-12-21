'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { mulaiSesi, verifyPassword } from '@/lib/auth';
import { all } from '@/lib/db';
import { catatGagal, resetGagal, terkunci } from '@/lib/ratelimit';

export async function loginAction(_prev: string, fd: FormData): Promise<string> {
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0].trim() || h.get('x-real-ip') || 'lokal';
  if (terkunci(ip)) return 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.';

  const user = String(fd.get('username') ?? '').trim();
  const pw = String(fd.get('password') ?? '');
  const a = (await all('admin', { username: user }))[0];
  const ok = !!a && verifyPassword(pw, a.password);
  if (!a) verifyPassword('x', 'pbkdf2$1000$AAAA$AAAA'); // samakan waktu respons
  if (ok) {
    resetGagal(ip);
    await mulaiSesi(a.username, a.id);
    redirect('/admin');
  }
  catatGagal(ip);
  return 'Username atau password salah.';
}
