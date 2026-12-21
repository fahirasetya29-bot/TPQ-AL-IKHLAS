import type { Row } from './types';

export const BULAN = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
export const TZ = 'Asia/Jakarta';

export const kelompok = (): string[] => 'ABCDEFGHI'.split('').map((c) => `Kelompok ${c}`);

/** Ambil nilai kolom dengan aman. */
export const g = (r: Row | Record<string, string> | null | undefined, k: string): string => (r && r[k]) || '';

export function toInt(s: string | undefined, def = 0): number {
  const n = parseInt((s ?? '').trim(), 10);
  return Number.isNaN(n) ? def : n;
}

/** Tanggal hari ini (WIB), format yyyy-MM-dd. */
export const today = (): string => new Date().toLocaleDateString('en-CA', { timeZone: TZ });

/** Waktu sekarang (WIB), format yyyy-MM-dd HH:mm:ss. */
export const now = (): string => new Date().toLocaleString('sv-SE', { timeZone: TZ });

export function hariIni(): string {
  const d = new Date(today() + 'T00:00:00Z').getUTCDay(); // 0 = Minggu
  return HARI[(d + 6) % 7];
}

export function tglValid(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** 2026-07-21 -> 21 Juli 2026 (pendek: 21 Jul 2026). */
export function tgl(iso: string | undefined, pendek = false): string {
  const s = (iso ?? '').slice(0, 10);
  if (!tglValid(s)) return '-';
  const [y, m, d] = s.split('-').map(Number);
  const b = BULAN[m];
  return `${d} ${pendek ? b.slice(0, 3) : b} ${y}`;
}

export function ringkas(s: string | undefined, n: number): string {
  const t = (s ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n).trim() + '…' : t;
}

export function inisial(nama: string | undefined): string {
  const n = (nama ?? '').trim();
  return n ? Array.from(n)[0].toUpperCase() : '?';
}

/** Terbaru dulu: tanggal menurun, lalu id menurun. */
export const terbaru = (a: Row, b: Row): number => g(b, 'tanggal').localeCompare(g(a, 'tanggal')) || toInt(b.id) - toInt(a.id);

export const HP_RE = /^(\+62|62|0)8[0-9]{7,12}$/;
export const bersihHp = (s: string) => s.replace(/[\s-]/g, '');

export function escapeHtml(s: string | undefined | null): string {
  return (s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

type SP = Record<string, string | string[] | undefined>;
/** Ambil satu parameter query (string, sudah di-trim). */
export function qp(sp: SP, k: string): string {
  const v = sp[k];
  return (Array.isArray(v) ? v[0] : v ?? '').trim();
}
