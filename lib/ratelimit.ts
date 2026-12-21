import 'server-only';

// Pembatas percobaan login: 5 kali gagal -> terkunci 5 menit (per alamat IP, di memori proses).
type Gagal = { n: number; kunciSampai: number };
const GAGAL = new Map<string, Gagal>();

export function terkunci(ip: string): boolean {
  return (GAGAL.get(ip)?.kunciSampai ?? 0) > Date.now();
}

export function catatGagal(ip: string): void {
  const n = (GAGAL.get(ip)?.n ?? 0) + 1;
  GAGAL.set(ip, n >= 5 ? { n: 0, kunciSampai: Date.now() + 300_000 } : { n, kunciSampai: 0 });
  if (GAGAL.size > 5000) for (const [k, v] of GAGAL) if (v.kunciSampai < Date.now() && v.n === 0) GAGAL.delete(k);
}

export function resetGagal(ip: string): void {
  GAGAL.delete(ip);
}
