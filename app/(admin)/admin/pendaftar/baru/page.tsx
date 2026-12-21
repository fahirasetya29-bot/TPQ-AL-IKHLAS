import Link from 'next/link';
import AdminPage from '@/components/admin/AdminPage';
import SantriForm from '@/components/SantriForm';
import { requireAdmin } from '@/lib/auth';
import { today } from '@/lib/util';
import { simpanPendaftar } from '../actions';

export const metadata = { title: 'Tambah santri' };

export default async function Baru() {
  await requireAdmin();
  return (
    <AdminPage title="Tambah santri">
      <Link className="back" href="/admin/pendaftar">Kembali</Link>
      <SantriForm admin action={simpanPendaftar} initial={{}} maxTgl={today()} batalHref="/admin/pendaftar" />
    </AdminPage>
  );
}
