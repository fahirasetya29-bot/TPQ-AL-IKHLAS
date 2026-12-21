import Link from 'next/link';
import type { Row } from '@/lib/types';
import { g, ringkas, tgl } from '@/lib/util';
import Thumb from './Thumb';

export function PostCard({ r, base, fotoKey, isiKey }: { r: Row; base: string; fotoKey: string; isiKey: string }) {
  return (
    <Link className="card post" href={`${base}/${r.id}`}>
      <Thumb file={g(r, fotoKey)} alt={g(r, 'judul')} />
      <div className="pb">
        <small>{tgl(g(r, 'tanggal'))}</small>
        <h3>{g(r, 'judul')}</h3>
        <p>{ringkas(g(r, isiKey), 110)}</p>
      </div>
    </Link>
  );
}

export function PostBlock({
  judul, semua, base, rows, fotoKey, isiKey, kosong,
}: { judul: string; semua: string; base: string; rows: Row[]; fotoKey: string; isiKey: string; kosong: string }) {
  return (
    <section className="wrap sec">
      <div className="sec-head">
        <h2>{judul}</h2>
        <Link href={semua}>Lihat semua</Link>
      </div>
      {rows.length === 0 ? (
        <p className="empty">{kosong}</p>
      ) : (
        <div className="grid g3">
          {rows.map((r) => <PostCard key={r.id} r={r} base={base} fotoKey={fotoKey} isiKey={isiKey} />)}
        </div>
      )}
    </section>
  );
}
