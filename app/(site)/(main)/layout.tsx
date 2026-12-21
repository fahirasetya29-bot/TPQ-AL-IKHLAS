import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import SiteNav from '@/components/SiteNav';
import { cfg } from '@/lib/db';

export default async function MainLayout({ children }: { children: ReactNode }) {
  const nama = await cfg('nama', 'TPQ Al-Ikhlas');
  return (
    <>
      <a className="skip" href="#isi">Lewati ke konten</a>
      <SiteNav nama={nama} />
      <main id="isi">{children}</main>
      <Footer />
    </>
  );
}
