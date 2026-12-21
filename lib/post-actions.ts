import 'server-only';
import { redirect } from 'next/navigation';
import { requireAdmin } from './auth';
import { get, insert, remove, update } from './db';
import { setFlash } from './flash';
import { GAMBAR, UserError, hapus, simpan } from './uploads';
import { tglValid } from './util';

type Opsi = { tabel: 'kegiatan' | 'berita'; fotoKey: string; isiKey: string; denganStatus: boolean };
const s = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();

export async function hapusPos(o: Opsi, fd: FormData) {
  await requireAdmin();
  const id = s(fd, 'id');
  const r = await get(o.tabel, id);
  if (r) { await hapus(r[o.fotoKey]); await remove(o.tabel, id); }
  await setFlash('ok', 'Data dihapus.');
  redirect(`/admin/${o.tabel}`);
}

export async function simpanPos(o: Opsi, fd: FormData) {
  await requireAdmin();
  const base = `/admin/${o.tabel}`;
  const id = s(fd, 'id');
  const back = base + (id ? `?ubah=${encodeURIComponent(id)}` : '?form=1');
  if (!s(fd, 'judul') || !tglValid(s(fd, 'tanggal')) || (o.denganStatus && !s(fd, o.isiKey))) {
    await setFlash('err', o.denganStatus ? 'Judul, isi, dan tanggal wajib diisi.' : 'Judul dan tanggal wajib diisi.');
    redirect(back);
  }
  let foto: string | null = null;
  try {
    foto = await simpan(fd.get('foto'), GAMBAR, 3);
  } catch (e) {
    if (!(e instanceof UserError)) throw e;
    await setFlash('err', e.message);
    redirect(back);
  }
  const v: Record<string, string> = { judul: s(fd, 'judul'), [o.isiKey]: s(fd, o.isiKey), tanggal: s(fd, 'tanggal') };
  if (o.denganStatus) v.status = s(fd, 'status') === 'terbit' ? 'terbit' : 'draft';
  const lama = id ? await get(o.tabel, id) : null;
  if (lama) {
    if (foto) { v[o.fotoKey] = foto; await hapus(lama[o.fotoKey]); }
    await update(o.tabel, id, v);
    await setFlash('ok', 'Data diperbarui.');
  } else {
    v[o.fotoKey] = foto ?? '';
    await insert(o.tabel, v);
    await setFlash('ok', 'Data ditambahkan.');
  }
  redirect(base);
}
