import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { cfg } from '@/lib/db';
import './style.css';

export const dynamic = 'force-dynamic';

export const viewport: Viewport = { themeColor: '#0c4a3c' };

export async function generateMetadata(): Promise<Metadata> {
  try {
    const nama = await cfg('nama', 'TPQ Al-Ikhlas');
    return { title: { default: nama, template: `%s – ${nama}` }, description: await cfg('tagline') };
  } catch {
    return { title: 'TPQ Al-Ikhlas' };
  }
}

export default function SiteRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Lexend:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
