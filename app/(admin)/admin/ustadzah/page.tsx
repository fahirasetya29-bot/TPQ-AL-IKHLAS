import Link from 'next/link';
import AdminPage from '@/components/admin/AdminPage';
import { Datalist, FotoInput, Kosong, Options, Td } from '@/components/admin/ui';
import ConfirmForm from '@/components/ConfirmForm';
import Icon from '@/components/Icon';
import { requireAdmin } from '@/lib/auth';
import { all, get } from '@/lib/db';
import type { Row } from '@/lib/types';
import { imgUrl } from '@/lib/uploads';
import { g, inisial, kelompok, qp } from '@/lib/util';
import { hapusUstadzah, simpanUstadzah } from './actions';

export const metadata = { title: 'Data ustadzah' };

const JABATAN = ['Kepala TPQ', 'Wakil kepala TPQ', 'Ustadzah pengajar', 'Pengajar tahfidz', "Pengajar Iqra'", 'Sekretaris', 'Bendahara'];
const BIDANG = ["Iqra'", 'Tahfidz Juz 30', 'Tajwid', 'Fiqih dan akhlak', 'Hafalan doa harian', 'Menulis Arab'];

export default async function Ustadzah({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const edit = qp(sp, 'ubah') ? await get('ustadzah', qp(sp, 'ubah')) : null;
  const form = !!edit || !!qp(sp, 'form');
  const cari = qp(sp, 'q').toLowerCase();
  const st = qp(sp, 'status');
  const kepala = (r: Row) => (g(r, 'jabatan').toLowerCase().includes('kepala') ? 0 : 1);
  const rows = (await all('ustadzah'))
    .filter((r) => !cari || `${g(r, 'nama')} ${g(r, 'jabatan')} ${g(r, 'bidang')}`.toLowerCase().includes(cari))
    .filter((r) => !st || g(r, 'status') === st)
    .sort((a, b) => kepala(a) - kepala(b) || g(a, 'nama').toLowerCase().localeCompare(g(b, 'nama').toLowerCase()));
  const e0: Record<string, string> = edit ?? {};

  return (
    <AdminPage title="Data ustadzah">
      {form ? (
        <form action={simpanUstadzah} className="panel form" key={e0.id ?? 'baru'}>
          <input type="hidden" name="id" value={e0.id ?? ''} />
          <div className="ph"><h2>{edit ? 'Ubah' : 'Tambah'} data ustadzah</h2></div>
          <div className="row">
            <label>Nama lengkap *<input name="nama" maxLength={100} defaultValue={e0.nama} required /></label>
            <label>Jabatan<input name="jabatan" list="dl-jabatan" maxLength={60} placeholder="Pilih atau ketik sendiri" defaultValue={e0.jabatan} /></label>
          </div>
          <div className="row">
            <label>Bidang yang diajarkan<input name="bidang" list="dl-bidang" maxLength={60} placeholder="Pilih atau ketik sendiri" defaultValue={e0.bidang} /></label>
            <label>Kelompok yang diampu
              <select name="kelompok" defaultValue={e0.kelompok ?? ''}>
                <option value="">Semua kelompok</option>
                <Options opts={kelompok()} />
              </select>
            </label>
          </div>
          <div className="row">
            <label>Pendidikan terakhir<input name="pendidikan" maxLength={80} placeholder="Contoh: S1 PAI" defaultValue={e0.pendidikan} /></label>
            <label>Mulai mengajar (tahun)<input name="mulai" inputMode="numeric" maxLength={4} placeholder="2019" defaultValue={e0.mulai} /></label>
          </div>
          <div className="row">
            <label>No. HP / WhatsApp <small>(hanya terlihat admin)</small><input name="hp" inputMode="tel" maxLength={20} defaultValue={e0.hp} /></label>
            <label>Status
              <select name="status" defaultValue={e0.status === 'nonaktif' ? 'nonaktif' : 'aktif'}>
                <option value="aktif">Aktif (tampil di website)</option>
                <option value="nonaktif">Nonaktif (disembunyikan)</option>
              </select>
            </label>
          </div>
          <label>Alamat <small>(hanya terlihat admin)</small><input name="alamat" maxLength={200} defaultValue={e0.alamat} /></label>
          <label>Profil singkat <small>(tampil di website)</small><textarea name="bio" rows={4} maxLength={600} defaultValue={e0.bio} /></label>
          <FotoInput label={<>Foto <small>(JPG/PNG/WEBP, maks 3 MB)</small></>} file={g(e0, 'foto')} />
          <div className="btns">
            <button className="btn">Simpan</button>
            <Link className="btn btn-ghost" href="/admin/ustadzah">Batal</Link>
          </div>
          <Datalist id="dl-jabatan" opts={JABATAN} />
          <Datalist id="dl-bidang" opts={BIDANG} />
        </form>
      ) : (
        <div className="toolbar"><Link className="btn" href="?form=1"><Icon name="tambah" />Tambah ustadzah</Link></div>
      )}

      <section className="panel">
        <form className="filter" method="get">
          <input name="q" type="search" placeholder="Cari nama, jabatan, atau bidang" defaultValue={qp(sp, 'q')} />
          <select name="status" defaultValue={st}>
            <option value="">Semua status</option>
            <option value="aktif">Aktif</option>
            <option value="nonaktif">Nonaktif</option>
          </select>
          <button className="btn">Cari</button>
          <Link className="btn btn-ghost" href="/admin/ustadzah">Reset</Link>
        </form>
        <div className="tw">
          <table className="rt">
            <thead><tr><th>Foto</th><th>Nama</th><th>Jabatan</th><th>Bidang</th><th>Kelompok</th><th>HP</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {rows.map((r) => {
                const u = imgUrl(g(r, 'foto'));
                const non = g(r, 'status') === 'nonaktif';
                return (
                  <tr key={r.id}>
                    <Td label="Foto">{u ? <img className="mini round" src={u} alt="" /> : <span className="mini ava-s">{inisial(g(r, 'nama'))}</span>}</Td>
                    <Td label="Nama"><b>{g(r, 'nama')}</b>{g(r, 'pendidikan').trim() && <><br /><small>{g(r, 'pendidikan')}</small></>}</Td>
                    <Td label="Jabatan">{g(r, 'jabatan')}</Td>
                    <Td label="Bidang">{g(r, 'bidang')}</Td>
                    <Td label="Kelompok">{g(r, 'kelompok').trim() ? g(r, 'kelompok') : 'Semua'}</Td>
                    <Td label="HP">{g(r, 'hp')}</Td>
                    <Td label="Status"><span className={`badge ${non ? 'b-ditolak' : 'b-diterima'}`}>{non ? 'Nonaktif' : 'Aktif'}</span></Td>
                    <td className="act">
                      <Link className="btn sm" href={`?ubah=${r.id}`}>Ubah</Link>
                      <ConfirmForm action={hapusUstadzah} message={`Hapus data ${g(r, 'nama')}?`}>
                        <input type="hidden" name="id" value={r.id} />
                        <button className="btn sm btn-red">Hapus</button>
                      </ConfirmForm>
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && <Kosong kolom={8}>Belum ada data ustadzah. Klik “Tambah ustadzah” untuk mulai.</Kosong>}
            </tbody>
          </table>
        </div>
      </section>
    </AdminPage>
  );
}
