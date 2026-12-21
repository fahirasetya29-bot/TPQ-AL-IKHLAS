import PageHero from '@/components/PageHero';
import UstadzahCard from '@/components/UstadzahCard';
import { ustadzahAktif } from '@/lib/queries';

export const metadata = { title: 'Ustadzah' };

export default async function Ustadzah() {
  const l = await ustadzahAktif();
  return (
    <>
      <PageHero judul="Ustadzah pengajar" sub="Para pengajar yang membimbing santri belajar Al-Qur'an" />
      <section className="wrap sec">
        {l.length === 0 ? (
          <p className="empty">Data ustadzah belum tersedia.</p>
        ) : (
          <div className="grid g3">{l.map((u) => <UstadzahCard key={u.id} u={u} lengkap />)}</div>
        )}
      </section>
    </>
  );
}
