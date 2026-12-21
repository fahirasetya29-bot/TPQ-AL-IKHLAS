import Link from 'next/link';

export const metadata = { title: '404' };

export default function NotFound() {
  return (
    <div className="center-body">
      <div className="login-card">
        <span className="logo big" lang="ar">ق</span>
        <h1>404</h1>
        <p>Halaman yang Anda cari tidak ditemukan.</p>
        <Link className="btn btn-green full" href="/">Kembali ke beranda</Link>
      </div>
    </div>
  );
}
