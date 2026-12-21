'use server';

import { redirect } from 'next/navigation';
import { insert } from '@/lib/db';
import { setFlash } from '@/lib/flash';
import { ambilSantri, validasiSantri, type SantriState } from '@/lib/santri';
import { DOKUMEN, GAMBAR, UserError, hapus, simpan } from '@/lib/uploads';
import { now, today } from '@/lib/util';

export async function daftarAction(_prev: SantriState, fd: FormData): Promise<SantriState> {
  if (String(fd.get('website') ?? '').trim()) redirect('/'); // jebakan bot

  const f = ambilSantri(fd);
  const errors = validasiSantri(f);
  let foto: string | null = null;
  let berkas: string | null = null;
  if (errors.length === 0) {
    try {
      foto = await simpan(fd.get('foto'), GAMBAR, 1, true);
      berkas = await simpan(fd.get('berkas'), DOKUMEN, 3, true);
    } catch (e) {
      if (!(e instanceof UserError)) throw e;
      errors.push(e.message);
      await hapus(foto);
    }
  }
  if (errors.length > 0) return { errors, values: f };

  await insert('pendaftar', {
    ...f,
    foto: foto ?? '',
    berkas: berkas ?? '',
    kelompok: 'Kelompok A',
    tahun: today().slice(0, 4),
    status: 'menunggu',
    dibuat: now(),
  });
  await setFlash('ok', 'Pendaftaran berhasil dikirim. Pihak TPQ akan menghubungi Anda lewat nomor yang didaftarkan.');
  redirect('/daftar');
}
