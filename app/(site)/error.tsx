'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="center-body">
      <div className="login-card">
        <span className="logo big" lang="ar">ق</span>
        <h1>500</h1>
        <p>Terjadi kesalahan di server. Coba lagi sebentar lagi.</p>
        <button className="btn btn-green full" onClick={() => reset()}>Coba lagi</button>
      </div>
    </div>
  );
}
