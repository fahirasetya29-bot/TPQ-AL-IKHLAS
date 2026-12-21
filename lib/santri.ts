import { HP_RE, bersihHp, tglValid, today } from './util';

export const KUNCI_SANTRI = ['nama', 'jk', 'tempat_lahir', 'tgl_lahir', 'alamat', 'asal_sekolah', 'jenjang', 'nama_ayah', 'nama_ibu', 'wali', 'hp'] as const;
export const JENJANG = ['Belum sekolah / PAUD', 'TK / RA', 'SD / MI', 'SMP / MTs', 'SMA / MA / SMK', 'Lainnya'];
export const STATUS = ['menunggu', 'diterima', 'ditolak'];

export type SantriState = { errors: string[]; values: Record<string, string> } | null;

/** Validasi biodata santri (dipakai formulir publik dan admin). */
export function validasiSantri(f: Record<string, string>): string[] {
  const err: string[] = [];
  if (!f.nama) err.push('Nama lengkap wajib diisi.');
  if (f.jk !== 'L' && f.jk !== 'P') err.push('Pilih jenis kelamin.');
  if (!f.tempat_lahir) err.push('Tempat lahir wajib diisi.');
  if (!tglValid(f.tgl_lahir) || f.tgl_lahir > today()) err.push('Tanggal lahir tidak valid.');
  if (!f.alamat) err.push('Alamat wajib diisi.');
  if (!f.nama_ayah && !f.nama_ibu && !f.wali) err.push('Isi minimal salah satu: nama ayah, ibu, atau wali.');
  if (!HP_RE.test(bersihHp(f.hp))) err.push('Nomor HP/WhatsApp tidak valid (contoh: 0857xxxxxxxx).');
  if (KUNCI_SANTRI.some((k) => f[k].length > 500)) err.push('Isian terlalu panjang.');
  return err;
}

export function ambilSantri(fd: FormData): Record<string, string> {
  const f: Record<string, string> = {};
  for (const k of KUNCI_SANTRI) f[k] = String(fd.get(k) ?? '').trim();
  return f;
}
