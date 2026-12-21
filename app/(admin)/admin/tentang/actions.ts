'use server';

import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { cfg, putCfg } from '@/lib/db';
import { setFlash } from '@/lib/flash';
import { GAMBAR, UserError, hapus, simpan } from '@/lib/uploads';

const KUNCI = ['nama', 'tagline', 'profil', 'sejarah', 'visi', 'misi', 'kontak', 'alamat'];

export async function simpanTentang(fd: FormData) {
  await requireAdmin();
  let foto: string | null = null;
  try {
    foto = await simpan(fd.get('foto'), GAMBAR, 3);
  } catch (e) {
    if (!(e instanceof UserError)) throw e;
    await setFlash('err', e.message);
    redirect('/admin/tentang');
  }
  for (const k of KUNCI) await putCfg(k, String(fd.get(k) ?? '').trim());
  if (foto) {
    await hapus(await cfg('foto'));
    await putCfg('foto', foto);
  }
  await setFlash('ok', 'Halaman Tentang berhasil disimpan.');
  redirect('/admin/tentang');
}
