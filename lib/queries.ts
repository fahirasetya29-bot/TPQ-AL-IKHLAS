import 'server-only';
import { all } from './db';
import type { Row } from './types';
import { g } from './util';

/** Ustadzah berstatus aktif; Kepala TPQ tampil lebih dulu, lalu urut nama. */
export async function ustadzahAktif(): Promise<Row[]> {
  const l = (await all('ustadzah')).filter((r) => g(r, 'status') !== 'nonaktif');
  const kepala = (r: Row) => (g(r, 'jabatan').toLowerCase().includes('kepala') ? 0 : 1);
  return l.sort((a, b) => kepala(a) - kepala(b) || g(a, 'nama').toLowerCase().localeCompare(g(b, 'nama').toLowerCase()));
}
