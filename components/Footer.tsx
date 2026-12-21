import Link from 'next/link';
import { cfg } from '@/lib/db';
import Icon from './Icon';

export default async function Footer() {
  const [n, tagline, alamat, kontak] = await Promise.all([cfg('nama', 'TPQ Al-Ikhlas'), cfg('tagline'), cfg('alamat'), cfg('kontak')]);
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <span className="logo" lang="ar">ق</span>
          <h4>{n}</h4>
          <p>{tagline}</p>
        </div>
        <div>
          <h4>Hubungi kami</h4>
          <p className="ico"><Icon name="lokasi" /><span>{alamat}</span></p>
          <p className="ico"><Icon name="telp" /><span>{kontak}</span></p>
        </div>
        <div>
          <h4>Jelajahi</h4>
          <ul className="flinks">
            <li><Link href="/tentang">Tentang</Link></li>
            <li><Link href="/ustadzah">Ustadzah</Link></li>
            <li><Link href="/jadwal">Jadwal</Link></li>
            <li><Link href="/kegiatan">Kegiatan</Link></li>
            <li><Link href="/berita">Berita</Link></li>
            <li><Link href="/daftar">Pendaftaran santri</Link></li>
          </ul>
        </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} {n}. Seluruh hak cipta dilindungi.</div>
    </footer>
  );
}
