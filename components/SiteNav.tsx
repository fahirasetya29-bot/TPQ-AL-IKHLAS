'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Icon from './Icon';

const MENU = [
  ['/', 'Beranda'],
  ['/tentang', 'Tentang'],
  ['/ustadzah', 'Ustadzah'],
  ['/jadwal', 'Jadwal'],
  ['/kegiatan', 'Kegiatan'],
  ['/berita', 'Berita'],
] as const;

export default function SiteNav({ nama }: { nama: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const aktif = (href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(href + '/'));

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link className="brand" href="/">
          <span className="logo" lang="ar">ق</span>
          <span className="brand-t">{nama}</span>
        </Link>
        <button className="burger" type="button" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name="menu" />
        </button>
        <nav className={`nav-links${open ? ' open' : ''}`} id="menu" onClick={() => setOpen(false)}>
          {MENU.map(([href, label]) => (
            <Link key={href} href={href} className={aktif(href) ? 'on' : undefined} aria-current={aktif(href) ? 'page' : undefined}>
              {label}
            </Link>
          ))}
          <Link className="btn btn-gold sm" href="/daftar">Daftar santri</Link>
          <Link className="login-link" href="/login">Masuk admin</Link>
        </nav>
      </div>
    </header>
  );
}
