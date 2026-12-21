import Link from 'next/link';
import Icon from '@/components/Icon';
import { PostBlock } from '@/components/PostCard';
import UstadzahCard from '@/components/UstadzahCard';
import { all, cfg, count } from '@/lib/db';
import { imgUrl } from '@/lib/uploads';
import { ustadzahAktif } from '@/lib/queries';
import { g, hariIni, terbaru, today } from '@/lib/util';

export const metadata = { title: 'Beranda' };

export default async function Beranda() {
  const hari = hariIni();
  const [nama, tagline, fotoCfg, santri, ust, jadwalHari, beritaAll, kegAll, nKeg] = await Promise.all([
    cfg('nama', 'TPQ Al-Ikhlas'),
    cfg('tagline'),
    cfg('foto'),
    count('pendaftar', { status: 'diterima' }),
    ustadzahAktif(),
    all('jadwal', { hari }),
    all('berita', { status: 'terbit' }),
    all('kegiatan'),
    count('kegiatan'),
  ]);
  const jadwal = jadwalHari.sort((a, b) => g(a, 'jam').localeCompare(g(b, 'jam')));
  const berita = beritaAll.sort(terbaru).slice(0, 3);
  const keg = kegAll.sort(terbaru).slice(0, 3);
  const foto = imgUrl(fotoCfg);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-txt">
            <p className="hero-ar" lang="ar" dir="rtl">اِقْرَأْ</p>
            <h1>{nama}</h1>
            <p className="lead">{tagline}</p>
            <div className="hero-btn">
              <Link className="btn btn-gold" href="/daftar">Daftarkan anak Anda</Link>
              <Link className="btn btn-ghost" href="/tentang">Kenali TPQ kami</Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="arch">
              {foto ? <img src={foto} alt={nama} /> : <span className="arch-ph" lang="ar">ق</span>}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="stats">
          <div><b>{santri}</b><span>santri aktif</span></div>
          <div><b>{ust.length}</b><span>ustadzah pengajar</span></div>
          <div><b>{nKeg}</b><span>kegiatan terdokumentasi</span></div>
          <div><b>{jadwal.length}</b><span>kegiatan hari {hari}</span></div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="sec-head">
          <h2>Jadwal hari ini, {hari}</h2>
          <Link href="/jadwal">Lihat semua jadwal</Link>
        </div>
        {jadwal.length === 0 ? (
          <p className="empty">Tidak ada kegiatan terjadwal hari ini.</p>
        ) : (
          <div className="grid g3">
            {jadwal.map((j) => (
              <div className="card jcard" key={j.id}>
                <span className="chip">{g(j, 'kelompok')}</span>
                <h3>{g(j, 'kegiatan')}</h3>
                <p className="ico"><Icon name="jam" /><span>{g(j, 'jam')}</span></p>
                {g(j, 'tempat').trim() && <p className="ico"><Icon name="lokasi" /><span>{g(j, 'tempat')}</span></p>}
                {g(j, 'pengajar').trim() && <p className="ico"><Icon name="ustadzah" /><span>{g(j, 'pengajar')}</span></p>}
              </div>
            ))}
          </div>
        )}
      </section>

      {ust.length > 0 && (
        <section className="band">
          <div className="wrap sec">
            <div className="sec-head">
              <h2>Para ustadzah kami</h2>
              <Link href="/ustadzah">Kenali semua ustadzah</Link>
            </div>
            <div className="grid g4">
              {ust.slice(0, 4).map((u) => <UstadzahCard key={u.id} u={u} lengkap={false} />)}
            </div>
          </div>
        </section>
      )}

      <PostBlock judul="Kegiatan terbaru" semua="/kegiatan" base="/kegiatan" rows={keg} fotoKey="foto" isiKey="deskripsi" kosong="Belum ada kegiatan." />
      <PostBlock judul="Berita dan informasi" semua="/berita" base="/berita" rows={berita} fotoKey="gambar" isiKey="isi" kosong="Belum ada berita." />

      <section className="wrap">
        <div className="cta">
          <div>
            <h2>Penerimaan santri baru {today().slice(0, 4)}</h2>
            <p>Isi formulir online, pihak TPQ akan menghubungi lewat WhatsApp.</p>
          </div>
          <Link className="btn btn-gold" href="/daftar">Daftar sekarang</Link>
        </div>
      </section>
    </>
  );
}
