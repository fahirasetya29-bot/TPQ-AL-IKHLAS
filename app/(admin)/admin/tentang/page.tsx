import AdminPage from '@/components/admin/AdminPage';
import { FotoInput } from '@/components/admin/ui';
import { requireAdmin } from '@/lib/auth';
import { cfgAll } from '@/lib/db';
import { simpanTentang } from './actions';

export const metadata = { title: 'Tentang' };

export default async function Tentang() {
  await requireAdmin();
  const c = await cfgAll();
  return (
    <AdminPage title="Tentang">
      <form action={simpanTentang} className="panel form">
        <div className="row">
          <label>Nama TPQ<input name="nama" defaultValue={c.nama} required /></label>
          <label>Tagline<input name="tagline" defaultValue={c.tagline} /></label>
        </div>
        <label>Profil<textarea name="profil" rows={4} defaultValue={c.profil} /></label>
        <label>Sejarah<textarea name="sejarah" rows={4} defaultValue={c.sejarah} /></label>
        <div className="row">
          <label>Visi<textarea name="visi" rows={4} defaultValue={c.visi} /></label>
          <label>Misi <small>(satu poin per baris)</small><textarea name="misi" rows={4} defaultValue={c.misi} /></label>
        </div>
        <div className="row">
          <label>Kontak<input name="kontak" defaultValue={c.kontak} /></label>
          <label>Alamat<input name="alamat" defaultValue={c.alamat} /></label>
        </div>
        <FotoInput label={<>Foto <small>(JPG/PNG/WEBP, maks 3 MB, dipakai di beranda dan halaman Tentang)</small></>} file={c.foto ?? ''} />
        <button className="btn">Simpan perubahan</button>
      </form>
    </AdminPage>
  );
}
