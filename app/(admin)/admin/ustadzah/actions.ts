'use server';

import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { get, insert, remove, update } from '@/lib/db';
import { setFlash } from '@/lib/flash';
import { GAMBAR, UserError, hapus, simpan } from '@/lib/uploads';
import { HP_RE, bersihHp, kelompok } from '@/lib/util';

const s = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();

async function selesai(tipe: 'ok' | 'err', pesan: string, ke: string): Promise<never> {
  await setFlash(tipe, pesan);
  redirect(ke);
}

export async function hapusUstadzah(fd: FormData) {
  await requireAdmin();
  const id = s(fd, 'id');
  const r = await get('ustadzah', id);
  if (r) { await hapus(r.foto); await remove('ustadzah', id); }
  await selesai('ok', 'Data ustadzah dihapus.', '/admin/ustadzah');
}

export async function simpanUstadzah(fd: FormData) {
  await requireAdmin();
  const id = s(fd, 'id');
  const back = '/admin/ustadzah' + (!id || id === '0' ? '?form=1' : `?ubah=${encodeURIComponent(id)}`);
  const nama = s(fd, 'nama');
  const hp = bersihHp(s(fd, 'hp'));
  const mulai = s(fd, 'mulai');
  const kel = s(fd, 'kelompok');
  if (!nama) await selesai('err', 'Nama ustadzah wajib diisi.', back);
  if (hp && !HP_RE.test(hp)) await selesai('err', 'Nomor HP tidak valid (contoh: 0857xxxxxxxx).', back);
  if (mulai && !/^\d{4}$/.test(mulai)) await selesai('err', 'Tahun mulai mengajar harus 4 angka, misalnya 2019.', back);
  if (kel && !kelompok().includes(kel)) await selesai('err', 'Kelompok tidak dikenal.', back);

  let foto: string | null = null;
  try {
    foto = await simpan(fd.get('foto'), GAMBAR, 3);
  } catch (e) {
    if (e instanceof UserError) return selesai('err', e.message, back);
    throw e;
  }
  const v: Record<string, string> = {
    nama, jabatan: s(fd, 'jabatan'), bidang: s(fd, 'bidang'), kelompok: kel, pendidikan: s(fd, 'pendidikan'),
    mulai, hp: s(fd, 'hp'), alamat: s(fd, 'alamat'), bio: s(fd, 'bio'), status: s(fd, 'status') === 'nonaktif' ? 'nonaktif' : 'aktif',
  };
  const lama = id ? await get('ustadzah', id) : null;
  if (lama) {
    if (foto) { v.foto = foto; await hapus(lama.foto); }
    await update('ustadzah', id, v);
    await setFlash('ok', 'Data ustadzah diperbarui.');
  } else {
    await insert('ustadzah', { ...v, foto: foto ?? '' });
    await setFlash('ok', 'Ustadzah ditambahkan.');
  }
  redirect('/admin/ustadzah');
}
