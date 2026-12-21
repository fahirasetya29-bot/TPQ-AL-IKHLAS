'use server';

import { redirect } from 'next/navigation';
import { hashPassword, requireAdmin, verifyPassword } from '@/lib/auth';
import { get, update } from '@/lib/db';
import { setFlash } from '@/lib/flash';

export async function gantiPassword(fd: FormData) {
  const adm = await requireAdmin();
  const lama = String(fd.get('lama') ?? '');
  const baru = String(fd.get('baru') ?? '');
  const ulang = String(fd.get('ulang') ?? '');
  const a = await get('admin', adm.id);
  if (!a || !verifyPassword(lama, a.password)) await setFlash('err', 'Password lama salah.');
  else if (baru.length < 8) await setFlash('err', 'Password baru minimal 8 karakter.');
  else if (baru !== ulang) await setFlash('err', 'Konfirmasi password tidak sama.');
  else {
    await update('admin', adm.id, { password: hashPassword(baru) });
    await setFlash('ok', 'Password berhasil diganti.');
  }
  redirect('/admin/akun');
}
