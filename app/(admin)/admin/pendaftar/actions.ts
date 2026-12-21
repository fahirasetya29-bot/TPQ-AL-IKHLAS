'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { get, insert, remove, update } from '@/lib/db';
import { setFlash } from '@/lib/flash';
import { STATUS, ambilSantri, validasiSantri, type SantriState } from '@/lib/santri';
import { DOKUMEN, GAMBAR, UserError, hapus, simpan } from '@/lib/uploads';
import { kelompok, now, today } from '@/lib/util';

const segarkan = () => revalidatePath('/admin', 'layout');

export async function hapusPendaftar(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get('id') ?? '');
  const r = await get('pendaftar', id);
  if (r) {
    await hapus(r.foto);
    await hapus(r.berkas);
    await remove('pendaftar', id);
  }
  await setFlash('ok', 'Data pendaftar dihapus.');
  segarkan();
  redirect('/admin/pendaftar');
}

export async function ubahStatus(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get('id') ?? '');
  const st = String(fd.get('status') ?? '');
  const kl = String(fd.get('kelompok') ?? '');
  if (STATUS.includes(st) && kelompok().includes(kl) && (await update('pendaftar', id, { status: st, kelompok: kl }))) {
    await setFlash('ok', 'Status pendaftar diperbarui.');
  }
  segarkan();
  redirect(`/admin/pendaftar/${encodeURIComponent(id)}`);
}

/** Tambah (id kosong) atau ubah data santri dari panel admin. */
export async function simpanPendaftar(_prev: SantriState, fd: FormData): Promise<SantriState> {
  await requireAdmin();
  const id = String(fd.get('id') ?? '').trim();
  const lama = id ? await get('pendaftar', id) : null;
  const f = ambilSantri(fd);
  const kelompokDipilih = String(fd.get('kelompok') ?? '').trim();
  const status = String(fd.get('status') ?? '').trim();
  const errors = validasiSantri(f);
  if (!STATUS.includes(status)) errors.push('Status tidak dikenal.');
  if (!kelompok().includes(kelompokDipilih)) errors.push('Pilih kelompok.');
  const nilai = { ...f, kelompok: kelompokDipilih, status };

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
  if (errors.length > 0) return { errors, values: nilai };

  segarkan();
  if (lama) {
    const v: Record<string, string> = { ...nilai };
    if (foto) { v.foto = foto; await hapus(lama.foto); }
    if (berkas) { v.berkas = berkas; await hapus(lama.berkas); }
    await update('pendaftar', id, v);
    await setFlash('ok', 'Data santri diperbarui.');
    redirect(`/admin/pendaftar/${id}`);
  }
  const baru = await insert('pendaftar', { ...nilai, foto: foto ?? '', berkas: berkas ?? '', tahun: today().slice(0, 4), dibuat: now() });
  await setFlash('ok', 'Santri berhasil ditambahkan.');
  redirect(`/admin/pendaftar/${baru.id}`);
}
