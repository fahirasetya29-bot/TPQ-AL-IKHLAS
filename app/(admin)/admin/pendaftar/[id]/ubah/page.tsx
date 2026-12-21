import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdminPage from '@/components/admin/AdminPage';
import SantriForm from '@/components/SantriForm';
import { requireAdmin } from '@/lib/auth';
import { get } from '@/lib/db';
import { imgUrl } from '@/lib/uploads';
import { g, today } from '@/lib/util';
import { simpanPendaftar } from '../../actions';

export const metadata = { title: 'Ubah data santri' };

export default async function Ubah({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const d = await get('pendaftar', (await params).id);
  if (!d) notFound();
  return (
    <AdminPage title="Ubah data santri">
      <Link className="back" href={`/admin/pendaftar/${d.id}`}>Kembali</Link>
      <SantriForm
        admin
        action={simpanPendaftar}
        id={d.id}
        initial={d}
        maxTgl={today()}
        fotoUrl={imgUrl(g(d, 'foto'))}
        adaBerkas={!!g(d, 'berkas')}
        batalHref={`/admin/pendaftar/${d.id}`}
      />
    </AdminPage>
  );
}
