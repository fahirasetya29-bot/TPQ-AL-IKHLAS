'use server';

import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { insert, remove, update } from '@/lib/db';
import { setFlash } from '@/lib/flash';
import { HARI, kelompok } from '@/lib/util';

const s = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();

export async function hapusJadwal(fd: FormData) {
  await requireAdmin();
  await remove('jadwal', s(fd, 'id'));
  await setFlash('ok', 'Jadwal dihapus.');
  redirect('/admin/jadwal');
}

export async function simpanJadwal(fd: FormData) {
  await requireAdmin();
  const id = s(fd, 'id');
  if (!HARI.includes(s(fd, 'hari')) || !['Semua', ...kelompok()].includes(s(fd, 'kelompok')) || !s(fd, 'jam') || !s(fd, 'kegiatan')) {
    await setFlash('err', 'Hari, kelompok, jam, dan nama kegiatan wajib diisi.');
    redirect(id ? `/admin/jadwal?ubah=${encodeURIComponent(id)}` : '/admin/jadwal?form=1');
  }
  const v = { hari: s(fd, 'hari'), kelompok: s(fd, 'kelompok'), jam: s(fd, 'jam'), kegiatan: s(fd, 'kegiatan'), tempat: s(fd, 'tempat'), pengajar: s(fd, 'pengajar') };
  if (id && (await update('jadwal', id, v))) await setFlash('ok', 'Jadwal diperbarui.');
  else {
    await insert('jadwal', v);
    await setFlash('ok', 'Jadwal ditambahkan.');
  }
  redirect('/admin/jadwal');
}
