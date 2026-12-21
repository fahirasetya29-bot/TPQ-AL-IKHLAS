import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdminPage from '@/components/admin/AdminPage';
import { Badge, Options } from '@/components/admin/ui';
import ConfirmForm from '@/components/ConfirmForm';
import { requireAdmin } from '@/lib/auth';
import { get } from '@/lib/db';
import { STATUS } from '@/lib/santri';
import { imgUrl } from '@/lib/uploads';
import { g, inisial, kelompok, tgl } from '@/lib/util';
import { hapusPendaftar, ubahStatus } from '../actions';

export const metadata = { title: 'Detail pendaftar' };

function Baris({ l, v }: { l: string; v?: string }) {
  return <tr><th>{l}</th><td>{v && v.trim() ? v : '-'}</td></tr>;
}

export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const d = await get('pendaftar', (await params).id);
  if (!d) notFound();
  const foto = imgUrl(g(d, 'foto'));
  const berkas = imgUrl(g(d, 'berkas'));
  const wa = g(d, 'hp').replace(/\D/g, '').replace(/^0/, '62');
  const pdf = berkas.endsWith('.pdf');

  return (
    <AdminPage title="Detail pendaftar">
      <Link className="back" href="/admin/pendaftar">Kembali ke daftar</Link>
      <div className="two detail">
        <section className="panel">
          <div className="profile">
            {foto ? <img src={foto} alt="" /> : <div className="ph-ava">{inisial(g(d, 'nama'))}</div>}
            <div>
              <h2>{g(d, 'nama')}</h2>
              <Badge s={g(d, 'status')} /> <span className="chip">{g(d, 'kelompok')}</span>
            </div>
          </div>
          <h3 className="fs">Biodata</h3>
          <table className="kv">
            <tbody>
              <Baris l="Jenis kelamin" v={g(d, 'jk') === 'L' ? 'Laki-laki' : 'Perempuan'} />
              <Baris l="Tempat, tgl lahir" v={`${g(d, 'tempat_lahir')}, ${tgl(g(d, 'tgl_lahir'))}`} />
              <Baris l="Alamat" v={g(d, 'alamat')} />
              <Baris l="Asal sekolah" v={g(d, 'asal_sekolah')} />
              <Baris l="Jenjang" v={g(d, 'jenjang')} />
              <Baris l="Tahun daftar" v={g(d, 'tahun')} />
              <Baris l="Waktu daftar" v={g(d, 'dibuat')} />
            </tbody>
          </table>
          <h3 className="fs">Orang tua atau wali</h3>
          <table className="kv">
            <tbody>
              <Baris l="Nama ayah" v={g(d, 'nama_ayah')} />
              <Baris l="Nama ibu" v={g(d, 'nama_ibu')} />
              <Baris l="Wali" v={g(d, 'wali')} />
              <Baris l="No. HP" v={g(d, 'hp')} />
            </tbody>
          </table>
          <div className="btns">
            <Link className="btn sm" href={`/admin/pendaftar/${d.id}/ubah`}>Ubah data</Link>
            {wa && <a className="btn sm btn-gold" target="_blank" rel="noopener" href={`https://wa.me/${wa}`}>Hubungi lewat WhatsApp</a>}
          </div>
        </section>
        <div>
          <section className="panel">
            <div className="ph"><h2>Ubah status</h2></div>
            <form action={ubahStatus} className="form">
              <input type="hidden" name="id" value={d.id} />
              <label>Status<select name="status" defaultValue={g(d, 'status')}><Options opts={STATUS} /></select></label>
              <label>Kelompok<select name="kelompok" defaultValue={g(d, 'kelompok')}><Options opts={kelompok()} /></select></label>
              <button className="btn">Simpan</button>
            </form>
          </section>
          <section className="panel">
            <div className="ph"><h2>Berkas</h2></div>
            {!berkas ? (
              <p className="empty">Tidak ada berkas diunggah.</p>
            ) : (
              <>
                {!pdf && <a href={berkas} target="_blank"><img className="berkas" src={berkas} alt="Berkas" /></a>}
                <a className="btn sm" href={berkas} target="_blank">Buka berkas{pdf ? ' (PDF)' : ''}</a>
              </>
            )}
          </section>
          <section className="panel danger">
            <ConfirmForm action={hapusPendaftar} message="Hapus data pendaftar ini beserta berkasnya? Tindakan tidak dapat dibatalkan.">
              <input type="hidden" name="id" value={d.id} />
              <button className="btn btn-red full">Hapus</button>
            </ConfirmForm>
          </section>
        </div>
      </div>
    </AdminPage>
  );
}
