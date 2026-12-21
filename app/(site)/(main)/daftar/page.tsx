import Flash from '@/components/Flash';
import PageHero from '@/components/PageHero';
import SantriForm from '@/components/SantriForm';
import { today } from '@/lib/util';
import { daftarAction } from './actions';

export const metadata = { title: 'Pendaftaran santri' };

export default function Daftar() {
  return (
    <>
      <PageHero judul="Pendaftaran santri baru" sub="Isi formulir dengan data yang benar" />
      <section className="wrap sec narrow">
        <Flash />
        <SantriForm action={daftarAction} initial={{}} maxTgl={today()} />
      </section>
    </>
  );
}
