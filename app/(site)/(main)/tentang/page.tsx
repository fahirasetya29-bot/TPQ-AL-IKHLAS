import Link from 'next/link';
import Icon from '@/components/Icon';
import Nl2br from '@/components/Nl2br';
import PageHero from '@/components/PageHero';
import { cfgAll } from '@/lib/db';
import { imgUrl } from '@/lib/uploads';

export const metadata = { title: 'Tentang' };

export default async function Tentang() {
  const c = await cfgAll();
  const misi = (c.misi ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const foto = imgUrl(c.foto);
  return (
    <>
      <PageHero judul="Tentang kami" sub={c.tagline} />
      <section className="wrap sec about">
        <div className="about-main">
          <h2>Profil</h2>
          <p><Nl2br text={c.profil ?? ''} /></p>
          <h2>Sejarah</h2>
          <p><Nl2br text={c.sejarah ?? ''} /></p>
          <div className="vm">
            <div className="card"><h3>Visi</h3><p><Nl2br text={c.visi ?? ''} /></p></div>
            <div className="card">
              <h3>Misi</h3>
              {misi.length > 1 ? <ol>{misi.map((m, i) => <li key={i}>{m}</li>)}</ol> : <p>{misi.join(' ')}</p>}
            </div>
          </div>
        </div>
        <aside className="about-side">
          {foto && <img className="side-img" src={foto} alt="" />}
          <div className="card">
            <h3>Kontak dan alamat</h3>
            <p className="ico"><Icon name="lokasi" /><span>{c.alamat}</span></p>
            <p className="ico"><Icon name="telp" /><span>{c.kontak}</span></p>
            <Link className="btn btn-green full" href="/daftar">Daftar santri</Link>
          </div>
        </aside>
      </section>
    </>
  );
}
