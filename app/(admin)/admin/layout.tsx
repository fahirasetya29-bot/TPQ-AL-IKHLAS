import Link from 'next/link';
import type { ReactNode } from 'react';
import AdminChrome from '@/components/admin/AdminChrome';
import SideNav from '@/components/admin/SideNav';
import Icon from '@/components/Icon';
import { requireAdmin } from '@/lib/auth';
import { cfg, count } from '@/lib/db';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  const [nama, baru] = await Promise.all([cfg('nama', 'TPQ Al-Ikhlas'), count('pendaftar', { status: 'menunggu' })]);
  return (
    <>
      <div className="scrim" data-scrim />
      <aside className="side" id="side">
        <div className="side-brand">
          <span className="logo" lang="ar">ق</span>
          <div><b>{nama}</b><small>Panel admin</small></div>
        </div>
        <SideNav baru={baru} />
        <div className="side-foot">
          <a href="/" target="_blank" rel="noopener"><Icon name="luar" /><span>Lihat website</span></a>
          <a href="/logout" className="out"><Icon name="keluar" /><span>Keluar</span></a>
        </div>
      </aside>
      <div className="main">{children}</div>
      <AdminChrome />
    </>
  );
}
