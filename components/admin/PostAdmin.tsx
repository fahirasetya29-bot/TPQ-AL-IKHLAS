import Link from 'next/link';
import ConfirmForm from '@/components/ConfirmForm';
import Icon from '@/components/Icon';
import { all, get } from '@/lib/db';
import { imgUrl } from '@/lib/uploads';
import { g, qp, ringkas, terbaru, tgl, today } from '@/lib/util';
import AdminPage from './AdminPage';
import { FotoInput, Kosong, Td } from './ui';

type Props = {
  tabel: 'kegiatan' | 'berita';
  judul: string;
  fotoKey: string;
  isiKey: string;
  isiLabel: string;
  denganStatus: boolean;
  searchParams: Record<string, string | string[] | undefined>;
  simpan: (fd: FormData) => void | Promise<void>;
  hapusAksi: (fd: FormData) => void | Promise<void>;
};

/** Halaman admin untuk kegiatan dan berita (bentuknya sama). */
export default async function PostAdmin(p: Props) {
  const { tabel: t, fotoKey, isiKey, denganStatus } = p;
  const edit = qp(p.searchParams, 'ubah') ? await get(t, qp(p.searchParams, 'ubah')) : null;
  const form = !!edit || !!qp(p.searchParams, 'form');
  const e0: Record<string, string> = edit ?? {};
  const rows = (await all(t)).sort(terbaru);

  return (
    <AdminPage title={p.judul}>
      {form ? (
        <form action={p.simpan} className="panel form" key={e0.id ?? 'baru'}>
          <input type="hidden" name="id" value={e0.id ?? ''} />
          <div className="ph"><h2>{edit ? 'Ubah' : 'Tambah'} {t}</h2></div>
          <div className="row">
            <label>Judul<input name="judul" defaultValue={e0.judul} required /></label>
            <label>Tanggal<input type="date" name="tanggal" defaultValue={e0.tanggal || today()} required /></label>
          </div>
          {denganStatus && (
            <label>Status
              <select name="status" defaultValue={e0.status === 'terbit' ? 'terbit' : 'draft'}>
                <option value="terbit">Terbit</option>
                <option value="draft">Draft</option>
              </select>
            </label>
          )}
          <label>{p.isiLabel}<textarea name={isiKey} rows={denganStatus ? 8 : 5} defaultValue={e0[isiKey]} required={denganStatus} /></label>
          <FotoInput label={<>Gambar <small>(JPG/PNG/WEBP, maks 3 MB)</small></>} file={g(e0, fotoKey)} />
          <div className="btns">
            <button className="btn">Simpan</button>
            <Link className="btn btn-ghost" href={`/admin/${t}`}>Batal</Link>
          </div>
        </form>
      ) : (
        <div className="toolbar"><Link className="btn" href="?form=1"><Icon name="tambah" />Tambah {t}</Link></div>
      )}
      <section className="panel">
        <div className="tw">
          <table className="rt">
            <thead><tr><th>Gambar</th><th>Judul</th><th>Tanggal</th>{denganStatus && <th>Status</th>}<th></th></tr></thead>
            <tbody>
              {rows.map((r) => {
                const u = imgUrl(g(r, fotoKey));
                const terbit = g(r, 'status') === 'terbit';
                return (
                  <tr key={r.id}>
                    <Td label="Gambar">{u ? <img className="mini" src={u} alt="" /> : null}</Td>
                    <Td label="Judul"><b>{g(r, 'judul')}</b><br /><small>{ringkas(g(r, isiKey), 70)}</small></Td>
                    <Td label="Tanggal">{tgl(g(r, 'tanggal'), true)}</Td>
                    {denganStatus && <Td label="Status"><span className={`badge ${terbit ? 'b-diterima' : 'b-menunggu'}`}>{terbit ? 'Terbit' : 'Draft'}</span></Td>}
                    <td className="act">
                      <Link className="btn sm" href={`?ubah=${r.id}`}>Ubah</Link>
                      <ConfirmForm action={p.hapusAksi} message="Hapus data ini?">
                        <input type="hidden" name="id" value={r.id} />
                        <button className="btn sm btn-red">Hapus</button>
                      </ConfirmForm>
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && <Kosong kolom={5}>Belum ada data.</Kosong>}
            </tbody>
          </table>
        </div>
      </section>
    </AdminPage>
  );
}
