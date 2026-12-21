import { readFlash } from '@/lib/flash';
import ClearFlash from './ClearFlash';

/** Menampilkan pesan satu-kali (berhasil/gagal) dari aksi sebelumnya. */
export default async function Flash() {
  const f = await readFlash();
  if (!f) return null;
  return (
    <>
      <div className={`alert alert-${f.t}`} role="status">{f.m}</div>
      <ClearFlash />
    </>
  );
}
