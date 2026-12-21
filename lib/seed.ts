import 'server-only';
import { hashPassword } from './auth';
import { count, insert, putCfg } from './db';

/** Isi data awal bila database masih kosong (sama seperti versi Java). */
export async function ensureSeed(): Promise<void> {
  if ((await count('pengaturan')) > 0) return;
  const pw = process.env.TPQ_ADMIN_PASSWORD;
  if (!pw || !pw.trim()) {
    console.error('[TPQ] Database kosong. Atur TPQ_ADMIN_PASSWORD (password admin awal), lalu jalankan ulang aplikasi.');
    return;
  }
  if ((await count('admin')) === 0) await insert('admin', { username: 'admin', password: hashPassword(pw) });
  const cfg: [string, string][] = [
    ['nama', 'TPQ AL-IKHLAS'],
    ['tagline', 'Mencetak generasi berilmu dan berakhlak mulia'],
    ['alamat', 'Kaligede, Senori, Tuban, Jawa Timur'],
    ['kontak', 'WhatsApp: 0857-3015-5871'],
    ['profil', 'TPQ Al-Ikhlas adalah wadah ..... '],
    ['sejarah', 'TPQ Al-Ikhlas berdiri sejak tahun ..... '],
    ['visi', 'menjadikan '],
    ['misi', 'menjadikan'],
    ['foto', ''],
  ];
  for (const [k, v] of cfg) await putCfg(k, v);
  await insert('berita', { judul: 'MAULID NABI', isi: 'PADA HARI SENIN 28 AGUSTUS', gambar: '', tanggal: '2026-07-21', status: 'terbit' });
  await insert('jadwal', { hari: 'Senin', kelompok: 'Semua', jam: '16.00-15.00', kegiatan: 'Hafalan Jus ama', tempat: 'tpq', pengajar: '' });
  await insert('kegiatan', { judul: 'kegiatan ', deskripsi: 'kegiatan maulid nabi', tanggal: '2026-07-21', foto: '' });
  console.log('[TPQ] Data awal dibuat. Masuk di /login dengan username "admin".');
}
