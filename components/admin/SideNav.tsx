'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon, { type IconName } from '../Icon';

const MENU: [string, string, IconName][] = [
  ['/admin', 'Dashboard', 'dash'],
  ['/admin/pendaftar', 'Pendaftaran santri', 'santri'],
  ['/admin/ustadzah', 'Data ustadzah', 'ustadzah'],
  ['/admin/tentang', 'Tentang', 'info'],
  ['/admin/jadwal', 'Jadwal kegiatan', 'jam'],
  ['/admin/kegiatan', 'Kegiatan', 'bintang'],
  ['/admin/berita', 'Berita dan informasi', 'berita'],
  ['/admin/akun', 'Akun saya', 'kunci'],
];

export default function SideNav({ baru }: { baru: number }) {
  const path = usePathname();
  const aktif = (href: string) => (href === '/admin' ? path === '/admin' : path === href || path.startsWith(href + '/'));
  return (
    <nav>
      {MENU.map(([href, label, ic]) => (
        <Link key={href} href={href} className={aktif(href) ? 'on' : undefined} aria-current={aktif(href) ? 'page' : undefined}>
          <Icon name={ic} />
          <span>{label}</span>
          {href === '/admin/pendaftar' && baru > 0 && <em>{baru}</em>}
        </Link>
      ))}
    </nav>
  );
}
