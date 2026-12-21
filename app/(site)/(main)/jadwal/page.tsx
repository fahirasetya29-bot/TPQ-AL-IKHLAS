import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { all } from '@/lib/db';
import type { Row } from '@/lib/types';
import { HARI, g, hariIni, kelompok, qp } from '@/lib/util';

export const metadata = { title: 'Jadwal kegiatan' };

export default async function Jadwal({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const tabs = ['Semua', ...kelompok()];
  const kel = tabs.includes(qp(sp, 'kelompok')) ? qp(sp, 'kelompok') : 'Semua';
  const rows = (await all('jadwal'))
    .filter((r) => kel === 'Semua' || g(r, 'kelompok') === 'Semua' || g(r, 'kelompok') === kel)
    .sort((a, b) => HARI.indexOf(g(a, 'hari')) - HARI.indexOf(g(b, 'hari')) || g(a, 'jam').localeCompare(g(b, 'jam')));
  const per = new Map<string, Row[]>();
  for (const r of rows) per.set(g(r, 'hari'), [...(per.get(g(r, 'hari')) ?? []), r]);
  const hari = hariIni();

  return (
    <>
      <PageHero judul="Jadwal kegiatan" sub="Jadwal belajar dan kegiatan rutin santri" />
      <section className="wrap sec">
        <div className="tabs" role="tablist">
          {tabs.map((t) => (
            <Link key={t} className={t === kel ? 'on' : ''} href={`?kelompok=${encodeURIComponent(t)}`}>{t}</Link>
          ))}
        </div>
        {per.size === 0 && <p className="empty">Belum ada jadwal untuk pilihan ini.</p>}
        <div className="grid g2">
          {[...per.entries()].map(([h, list]) => {
            const ini = h === hari;
            return (
              <div key={h} className={`card day${ini ? ' today' : ''}`}>
                <h3>{h}{ini && <> <span className="chip chip-gold">Hari ini</span></>}</h3>
                {list.map((j) => (
                  <div className="slot" key={j.id}>
                    <b>{g(j, 'jam')}</b>
                    <div>
                      <strong>{g(j, 'kegiatan')}</strong>
                      <small>{[g(j, 'tempat'), g(j, 'pengajar'), g(j, 'kelompok')].filter((s) => s.trim()).join(', ')}</small>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
