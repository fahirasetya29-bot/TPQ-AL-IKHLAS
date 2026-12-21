import Link from 'next/link';
import AdminPage from '@/components/admin/AdminPage';
import { Badge, Kosong, Options, Td } from '@/components/admin/ui';
import ConfirmForm from '@/components/ConfirmForm';
import Icon from '@/components/Icon';
import { requireAdmin } from '@/lib/auth';
import { all } from '@/lib/db';
import { urutPendaftar } from '@/lib/pendaftar';
import { STATUS } from '@/lib/santri';
import { g, kelompok, qp, toInt } from '@/lib/util';
import { hapusPendaftar } from './actions';

export const metadata = { title: 'Pendaftaran santri' };

export default async function Pendaftar({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const semua = await urutPendaftar(sp);
  const per = 15;
  const total = semua.length;
  const hm = Math.max(1, Math.ceil(total / per));
  const hal = Math.min(Math.max(1, toInt(qp(sp, 'hal'), 1)), hm);
  const rows = semua.slice((hal - 1) * per, hal * per);
  const tahun = [...new Set((await all('pendaftar')).map((r) => g(r, 'tahun')).filter(Boolean))].sort().reverse();

  const qs = new URLSearchParams();
  for (const k of ['q', 'status', 'tahun', 'kelompok']) if (qp(sp, k)) qs.set(k, qp(sp, k));
  const dasar = qs.toString();
  const link = (extra: string) => `?${[dasar, extra].filter(Boolean).join('&')}`;
  const ekspor = (fmt: string) => `/admin/pendaftar/export?${[dasar, `format=${fmt}`].filter(Boolean).join('&')}`;
  let i = (hal - 1) * per;

  return (
    <AdminPage title="Pendaftaran santri">
      <div className="toolbar">
        <Link className="btn" href="/admin/pendaftar/baru"><Icon name="tambah" />Tambah santri</Link>
      </div>
      <section className="panel">
        <form className="filter" method="get">
          <input name="q" type="search" placeholder="Cari nama, HP, atau orang tua" defaultValue={qp(sp, 'q')} />
          <select name="status" defaultValue={qp(sp, 'status')}>
            <option value="">Semua status</option>
            {STATUS.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
          </select>
          <select name="tahun" defaultValue={qp(sp, 'tahun')}>
            <option value="">Semua tahun</option>
            {tahun.map((t) => <option key={t}>{t}</option>)}
          </select>
          <select name="kelompok" defaultValue={qp(sp, 'kelompok')}>
            <option value="">Semua kelompok</option>
            <Options opts={kelompok()} />
          </select>
          <button className="btn">Cari</button>
          <Link className="btn btn-ghost" href="/admin/pendaftar">Reset</Link>
          <span className="grow" />
          <a className="btn btn-gold" href={ekspor('excel')}>Unduh Excel</a>
          <a className="btn btn-gold" target="_blank" href={ekspor('pdf')}>Cetak PDF</a>
        </form>
        <div className="tw">
          <table className="rt">
            <thead>
              <tr><th>#</th><th>Nama</th><th>L/P</th><th>Jenjang</th><th>Kelompok</th><th>Tahun</th><th>HP</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                i++;
                return (
                  <tr key={r.id}>
                    <Td label="No">{i}</Td>
                    <Td label="Nama"><b>{g(r, 'nama')}</b></Td>
                    <Td label="L/P">{g(r, 'jk')}</Td>
                    <Td label="Jenjang">{g(r, 'jenjang')}</Td>
                    <Td label="Kelompok">{g(r, 'kelompok')}</Td>
                    <Td label="Tahun">{g(r, 'tahun')}</Td>
                    <Td label="HP">{g(r, 'hp')}</Td>
                    <Td label="Status"><Badge s={g(r, 'status')} /></Td>
                    <td className="act">
                      <Link className="btn sm" href={`/admin/pendaftar/${r.id}`}>Detail</Link>
                      <ConfirmForm action={hapusPendaftar} message={`Hapus data ${g(r, 'nama')}?`}>
                        <input type="hidden" name="id" value={r.id} />
                        <button className="btn sm btn-red">Hapus</button>
                      </ConfirmForm>
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && <Kosong kolom={9}>Tidak ada data yang cocok.</Kosong>}
            </tbody>
          </table>
        </div>
        <div className="pager">
          <span>{total} data</span>
          {Array.from({ length: hm }, (_, k) => k + 1).map((p) => (
            <Link key={p} className={p === hal ? 'on' : ''} href={link(`hal=${p}`)}>{p}</Link>
          ))}
        </div>
      </section>
    </AdminPage>
  );
}
