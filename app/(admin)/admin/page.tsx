import Link from 'next/link';
import AdminPage from '@/components/admin/AdminPage';
import { Badge, Td } from '@/components/admin/ui';
import { requireAdmin } from '@/lib/auth';
import { all, count } from '@/lib/db';
import { g, kelompok, terbaru, tgl, today } from '@/lib/util';

export const metadata = { title: 'Dashboard' };

function Kpi({ kelas, label, n, href }: { kelas: string; label: string; n: number; href: string }) {
  return <Link className={`kpi ${kelas}`} href={href}><span>{label}</span><b>{n}</b></Link>;
}

export default async function Dashboard() {
  await requireAdmin();
  const [pend, ust, nKeg, nBerita, kegAll] = await Promise.all([
    all('pendaftar'),
    all('ustadzah'),
    count('kegiatan'),
    count('berita'),
    all('kegiatan'),
  ]);
  const baru = pend.filter((r) => g(r, 'status') === 'menunggu').length;
  const nUst = ust.filter((r) => g(r, 'status') !== 'nonaktif').length;
  const perKel = new Map(kelompok().map((k) => [k, 0]));
  for (const r of pend) if (g(r, 'status') === 'diterima') perKel.set(g(r, 'kelompok'), (perKel.get(g(r, 'kelompok')) ?? 0) + 1);
  const maks = Math.max(1, ...perKel.values());
  const recent = [...pend].sort((a, b) => g(b, 'dibuat').localeCompare(g(a, 'dibuat'))).slice(0, 6);
  const hariIni = today();
  let keg = kegAll.filter((r) => g(r, 'tanggal') >= hariIni).sort((a, b) => g(a, 'tanggal').localeCompare(g(b, 'tanggal'))).slice(0, 5);
  let judulKeg = 'Kegiatan terdekat';
  if (keg.length === 0) {
    judulKeg = 'Kegiatan terbaru';
    keg = [...kegAll].sort(terbaru).slice(0, 5);
  }

  return (
    <AdminPage title="Dashboard">
      <div className="cards">
        <Kpi kelas="k1" label="Total pendaftar" n={pend.length} href="/admin/pendaftar" />
        <Kpi kelas="k2" label="Menunggu konfirmasi" n={baru} href="/admin/pendaftar?status=menunggu" />
        <Kpi kelas="k5" label="Ustadzah aktif" n={nUst} href="/admin/ustadzah" />
        <Kpi kelas="k3" label="Kegiatan" n={nKeg} href="/admin/kegiatan" />
        <Kpi kelas="k4" label="Berita" n={nBerita} href="/admin/berita" />
      </div>

      <div className="two">
        <section className="panel">
          <div className="ph"><h2>Pendaftar terbaru</h2><Link href="/admin/pendaftar">Lihat semua</Link></div>
          {recent.length === 0 ? (
            <p className="empty">Belum ada pendaftar.</p>
          ) : (
            <div className="tw">
              <table className="rt">
                <thead><tr><th>Nama</th><th>Jenjang</th><th>Tanggal</th><th>Status</th></tr></thead>
                <tbody>
                  {recent.map((r) => (
                    <tr key={r.id}>
                      <Td label="Nama"><Link href={`/admin/pendaftar/${r.id}`}><b>{g(r, 'nama')}</b></Link></Td>
                      <Td label="Jenjang">{g(r, 'jenjang')}</Td>
                      <Td label="Tanggal">{tgl(g(r, 'dibuat'), true)}</Td>
                      <Td label="Status"><Badge s={g(r, 'status')} /></Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className="panel">
          <div className="ph"><h2>{judulKeg}</h2><Link href="/admin/kegiatan">Kelola</Link></div>
          {keg.length === 0 && <p className="empty">Belum ada kegiatan.</p>}
          <ul className="tl">
            {keg.map((k) => <li key={k.id}><b>{tgl(g(k, 'tanggal'), true)}</b><span>{g(k, 'judul')}</span></li>)}
          </ul>
        </section>
      </div>

      <section className="panel">
        <div className="ph"><h2>Santri diterima per kelompok</h2></div>
        <div className="bars">
          {[...perKel.entries()].map(([k, n]) => (
            <div className="bar" key={k}>
              <span>{k.replace('Kelompok ', '')}</span>
              <i style={{ '--w': `${Math.floor((n * 100) / maks)}%` } as React.CSSProperties} />
              <b>{n}</b>
            </div>
          ))}
        </div>
      </section>
    </AdminPage>
  );
}
