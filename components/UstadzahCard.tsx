import type { Row } from '@/lib/types';
import { imgUrl } from '@/lib/uploads';
import { g, inisial, ringkas } from '@/lib/util';

export default function UstadzahCard({ u, lengkap }: { u: Row; lengkap: boolean }) {
  const foto = imgUrl(g(u, 'foto'));
  return (
    <article className="card ust">
      <div className="ust-foto">
        {foto ? <img loading="lazy" src={foto} alt={`Foto ${g(u, 'nama')}`} /> : <span className="ava">{inisial(g(u, 'nama'))}</span>}
      </div>
      <h3>{g(u, 'nama')}</h3>
      <p className="ust-jab">{g(u, 'jabatan').trim() ? g(u, 'jabatan') : 'Pengajar'}</p>
      <p className="chips">
        {g(u, 'kelompok') && <span className="chip">{g(u, 'kelompok')}</span>}
        {g(u, 'bidang') && <span className="chip chip-gold">{g(u, 'bidang')}</span>}
      </p>
      {lengkap && (
        <>
          {g(u, 'pendidikan') && <p className="ust-meta">Pendidikan: {g(u, 'pendidikan')}</p>}
          {g(u, 'mulai') && <p className="ust-meta">Mengajar sejak {g(u, 'mulai')}</p>}
          {g(u, 'bio') && <p className="ust-bio">{ringkas(g(u, 'bio'), 160)}</p>}
        </>
      )}
    </article>
  );
}
