import AdminPage from '@/components/admin/AdminPage';
import { requireAdmin } from '@/lib/auth';
import { gantiPassword } from './actions';

export const metadata = { title: 'Akun saya' };

export default async function Akun() {
  await requireAdmin();
  return (
    <AdminPage title="Akun saya">
      <form action={gantiPassword} className="panel form narrow-f">
        <div className="ph"><h2>Ganti password</h2></div>
        <label>Password lama<input type="password" name="lama" autoComplete="current-password" required /></label>
        <label>Password baru <small>(minimal 8 karakter)</small><input type="password" name="baru" minLength={8} autoComplete="new-password" required /></label>
        <label>Ulangi password baru<input type="password" name="ulang" minLength={8} autoComplete="new-password" required /></label>
        <button className="btn">Simpan password</button>
      </form>
    </AdminPage>
  );
}
