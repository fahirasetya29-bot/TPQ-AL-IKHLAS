import 'server-only';
import { randomBytes } from 'node:crypto';
import { BUCKET_PRIVAT, BUCKET_PUBLIK, sb } from './supabase';

/** Kesalahan yang pesannya boleh ditampilkan ke pengguna. */
export class UserError extends Error {}

export const GAMBAR = ['jpg', 'png', 'webp'];
export const DOKUMEN = ['jpg', 'png', 'webp', 'pdf'];

const NAMA = /^[A-Za-z0-9]+\.[a-z0-9]+$/;
const MIME: Record<string, string> = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', pdf: 'application/pdf' };

export const mime = (ext: string) => MIME[ext] ?? 'application/octet-stream';
/** Berkas pendaftar diawali "p" (huruf yang tak muncul di hex) dan disimpan di bucket privat. */
export const isPrivat = (name: string) => name.startsWith('p');
export const namaValid = (name: string | null | undefined): name is string => !!name && NAMA.test(name);

/** URL file unggahan, atau "" bila nama tidak valid. */
export const imgUrl = (name: string | undefined): string => (namaValid(name) ? `/uploads/${name}` : '');

function deteksi(d: Uint8Array): string | null {
  if (d.length > 12 && d[0] === 0xff && d[1] === 0xd8 && d[2] === 0xff) return 'jpg';
  if (d.length > 8 && d[0] === 0x89 && d[1] === 0x50 && d[2] === 0x4e && d[3] === 0x47) return 'png';
  if (d.length > 12 && String.fromCharCode(...d.slice(0, 4)) === 'RIFF' && String.fromCharCode(...d.slice(8, 12)) === 'WEBP') return 'webp';
  if (d.length > 5 && String.fromCharCode(...d.slice(0, 4)) === '%PDF') return 'pdf';
  return null;
}

/** Simpan unggahan setelah memeriksa isi file sebenarnya. Return nama file, atau null bila tidak ada file. */
export async function simpan(
  file: FormDataEntryValue | null,
  boleh: string[],
  maxMb: number,
  privat = false,
): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > maxMb * 1048576) throw new UserError(`Ukuran file maksimal ${maxMb} MB.`);
  const data = new Uint8Array(await file.arrayBuffer());
  const ext = deteksi(data);
  if (!ext || !boleh.includes(ext)) throw new UserError(`Tipe file tidak diizinkan (${boleh.join(', ')}).`);
  const nama = `${privat ? 'p' : ''}${randomBytes(8).toString('hex')}.${ext}`;
  const { error } = await sb()
    .storage.from(privat ? BUCKET_PRIVAT : BUCKET_PUBLIK)
    .upload(nama, data, { contentType: mime(ext), upsert: false });
  if (error) {
    console.error('Gagal mengunggah file:', error.message);
    throw new UserError('Gagal menyimpan file. Coba lagi sebentar lagi.');
  }
  return nama;
}

export async function hapus(name: string | null | undefined): Promise<void> {
  if (!namaValid(name)) return;
  const { error } = await sb()
    .storage.from(isPrivat(name) ? BUCKET_PRIVAT : BUCKET_PUBLIK)
    .remove([name]);
  if (error) console.error(`Gagal menghapus file ${name}:`, error.message);
}

export async function baca(name: string): Promise<Buffer | null> {
  if (!namaValid(name)) return null;
  const { data, error } = await sb()
    .storage.from(isPrivat(name) ? BUCKET_PRIVAT : BUCKET_PUBLIK)
    .download(name);
  if (error || !data) return null;
  return Buffer.from(await data.arrayBuffer());
}
