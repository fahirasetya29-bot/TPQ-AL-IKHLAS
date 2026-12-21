'use client';

import Link from 'next/link';
import { useActionState } from 'react';

export default function LoginForm({
  nama,
  action,
}: {
  nama: string;
  action: (prev: string, fd: FormData) => Promise<string>;
}) {
  const [err, formAction, pending] = useActionState(action, '');
  return (
    <form action={formAction} className="login-card">
      <span className="logo big" lang="ar">ق</span>
      <h1>Masuk admin</h1>
      <p>{nama}</p>
      {err && <div className="alert alert-err">{err}</div>}
      <label>Username<input name="username" autoComplete="username" autoFocus required /></label>
      <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
      <button className="btn btn-green full" disabled={pending}>{pending ? 'Memeriksa…' : 'Masuk'}</button>
      <Link className="back" href="/">Kembali ke beranda</Link>
    </form>
  );
}
