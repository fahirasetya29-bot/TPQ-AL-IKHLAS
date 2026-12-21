import 'server-only';
import { all } from './db';
import type { Row } from './types';
import { g, qp, toInt } from './util';

type SP = Record<string, string | string[] | undefined>;

/** Pendaftar yang cocok dengan filter (q, status, tahun, kelompok), terbaru dulu. */
export async function urutPendaftar(sp: SP): Promise<Row[]> {
  const q = qp(sp, 'q').toLowerCase();
  const st = qp(sp, 'status');
  const th = qp(sp, 'tahun');
  const kl = qp(sp, 'kelompok');
  return (await all('pendaftar'))
    .filter(
      (r) =>
        (!q || `${g(r, 'nama')} ${g(r, 'hp')} ${g(r, 'nama_ayah')} ${g(r, 'nama_ibu')}`.toLowerCase().includes(q)) &&
        (!st || g(r, 'status') === st) &&
        (!th || g(r, 'tahun') === th) &&
        (!kl || g(r, 'kelompok') === kl),
    )
    .sort((a, b) => g(b, 'dibuat').localeCompare(g(a, 'dibuat')) || toInt(b.id) - toInt(a.id));
}
