import type { ReactNode } from 'react';
import { getAdmin } from '@/lib/auth';
import Flash from '../Flash';
import Icon from '../Icon';

/** Kerangka isi halaman admin: bilah atas (judul, nama admin), pesan, dan konten. */
export default async function AdminPage({ title, children }: { title: string; children: ReactNode }) {
  const a = await getAdmin();
  return (
    <>
      <header className="top">
        <button className="burger" type="button" aria-label="Buka menu" data-drawer><Icon name="menu" /></button>
        <h1>{title}</h1>
        <span className="who">{a?.username ?? 'admin'}</span>
      </header>
      <div className="content">
        <Flash />
        {children}
      </div>
    </>
  );
}
