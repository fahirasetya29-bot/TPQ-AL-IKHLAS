import { notFound } from 'next/navigation';
import Link from 'next/link';
import Nl2br from './Nl2br';
import PageHero from './PageHero';
import { PostCard } from './PostCard';
import { all, get } from '@/lib/db';
import { imgUrl } from '@/lib/uploads';
import { g, terbaru, tgl } from '@/lib/util';

type Cfg = { tabel: 'kegiatan' | 'berita'; judul: string; sub: string; fotoKey: string; isiKey: string; hanyaTerbit: boolean };

export async function DaftarPos({ tabel, judul, sub, fotoKey, isiKey, hanyaTerbit }: Cfg) {
  const rows = (await all(tabel, hanyaTerbit ? { status: 'terbit' } : {})).sort(terbaru);
  return (
    <>
      <PageHero judul={judul} sub={sub} />
      <section className="wrap sec">
        {rows.length === 0 ? (
          <p className="empty">Belum ada data.</p>
        ) : (
          <div className="grid g3">
            {rows.map((r) => <PostCard key={r.id} r={r} base={`/${tabel}`} fotoKey={fotoKey} isiKey={isiKey} />)}
          </div>
        )}
      </section>
    </>
  );
}

export async function DetailPos({ tabel, id, fotoKey, isiKey, hanyaTerbit }: Omit<Cfg, 'judul' | 'sub'> & { id: string }) {
  const r = await get(tabel, id);
  if (!r || (hanyaTerbit && g(r, 'status') !== 'terbit')) notFound();
  const u = imgUrl(g(r, fotoKey));
  return (
    <section className="wrap sec article">
      <Link className="back" href={`/${tabel}`}>Kembali ke {tabel === 'berita' ? 'berita' : 'kegiatan'}</Link>
      <small>{tgl(g(r, 'tanggal'))}</small>
      <h1>{g(r, 'judul')}</h1>
      {u && <img className="cover" src={u} alt="" />}
      <div className="prose"><Nl2br text={g(r, isiKey)} /></div>
    </section>
  );
}

/** Judul halaman detail untuk <title>. */
export async function judulPos(tabel: string, id: string): Promise<string> {
  const r = await get(tabel, id);
  return r ? g(r, 'judul') : 'Tidak ditemukan';
}
