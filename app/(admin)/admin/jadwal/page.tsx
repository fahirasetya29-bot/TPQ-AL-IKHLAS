import Link from 'next/link';
import AdminPage from '@/components/admin/AdminPage';
import { Datalist, Kosong, Options, Td } from '@/components/admin/ui';
import ConfirmForm from '@/components/ConfirmForm';
import Icon from '@/components/Icon';
import { requireAdmin } from '@/lib/auth';
import { all, get } from '@/lib/db';
import { HARI, g, kelompok, qp } from '@/lib/util';
import { hapusJadwal, simpanJadwal } from './actions';

export const metadata = { title: 'Jadwal kegiatan' };

export default async function Jadwal({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const kel = ['Semua', ...kelompok()];
  const edit = qp(sp, 'ubah') ? await get('jadwal', qp(sp, 'ubah')) : null;
  const form = !!edit || !!qp(sp, 'form');
  const e0: Record<string, string> = edit ?? {};
  const rows = (await all('jadwal')).sort((a, b) => HARI.indexOf(g(a, 'hari')) - HARI.indexOf(g(b, 'hari')) || g(a, 'jam').localeCompare(g(b, 'jam')));
  const namaUst = (await all('ustadzah')).filter((r) => g(r, 'status') !== 'nonaktif').map((r) => g(r, 'nama')).sort();

  return (
    <AdminPage title="Jadwal kegiatan">
      {form ? (
        <form action={simpanJadwal} className="panel form" key={e0.id ?? 'baru'}>
          <input type="hidden" name="id" value={e0.id ?? ''} />
          <div className="ph"><h2>{edit ? 'Ubah' : 'Tambah'} jadwal</h2></div>
          <div className="row">
            <label>Hari<select name="hari" defaultValue={e0.hari}><Options opts={HARI} /></select></label>
            <label>Kelompok<select name="kelompok" defaultValue={e0.kelompok || 'Semua'}><Options opts={kel} /></select></label>
          </div>
          <div className="row">
            <label>Jam<input name="jam" placeholder="15.30 - 17.00" defaultValue={e0.jam} required /></label>
            <label>Tempat<input name="tempat" defaultValue={e0.tempat} /></label>
          </div>
          <div className="row">
            <label>Nama kegiatan<input name="kegiatan" defaultValue={e0.kegiatan} required /></label>
            <label>Ustadzah pengajar <small>(pilih dari data ustadzah)</small><input name="pengajar" list="dl-ust" defaultValue={e0.pengajar} /></label>
          </div>
          <Datalist id="dl-ust" opts={namaUst} />
          <div className="btns">
            <button className="btn">Simpan</button>
            <Link className="btn btn-ghost" href="/admin/jadwal">Batal</Link>
          </div>
        </form>
      ) : (
        <div className="toolbar"><Link className="btn" href="?form=1"><Icon name="tambah" />Tambah jadwal</Link></div>
      )}
      <section className="panel">
        <div className="tw">
          <table className="rt">
            <thead><tr><th>Hari</th><th>Jam</th><th>Kegiatan</th><th>Kelompok</th><th>Tempat</th><th>Pengajar</th><th></th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <Td label="Hari"><b>{g(r, 'hari')}</b></Td>
                  <Td label="Jam">{g(r, 'jam')}</Td>
                  <Td label="Kegiatan">{g(r, 'kegiatan')}</Td>
                  <Td label="Kelompok">{g(r, 'kelompok')}</Td>
                  <Td label="Tempat">{g(r, 'tempat')}</Td>
                  <Td label="Pengajar">{g(r, 'pengajar')}</Td>
                  <td className="act">
                    <Link className="btn sm" href={`?ubah=${r.id}`}>Ubah</Link>
                    <ConfirmForm action={hapusJadwal} message="Hapus jadwal ini?">
                      <input type="hidden" name="id" value={r.id} />
                      <button className="btn sm btn-red">Hapus</button>
                    </ConfirmForm>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && <Kosong kolom={7}>Belum ada jadwal.</Kosong>}
            </tbody>
          </table>
        </div>
      </section>
    </AdminPage>
  );
}
