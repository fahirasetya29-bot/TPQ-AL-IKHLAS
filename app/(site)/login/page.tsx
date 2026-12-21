import { redirect } from 'next/navigation';
import LoginForm from '@/components/LoginForm';
import { getAdmin } from '@/lib/auth';
import { cfg } from '@/lib/db';
import { loginAction } from './actions';

export const metadata = { title: 'Masuk admin', robots: { index: false } };

export default async function Login() {
  if (await getAdmin()) redirect('/admin');
  const nama = await cfg('nama', 'TPQ Al-Ikhlas');
  return (
    <div className="center-body">
      <LoginForm nama={nama} action={loginAction} />
    </div>
  );
}
