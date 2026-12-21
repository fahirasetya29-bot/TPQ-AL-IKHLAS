import PostAdmin from '@/components/admin/PostAdmin';
import { requireAdmin } from '@/lib/auth';
import { hapusKegiatan, simpanKegiatan } from './actions';

export const metadata = { title: 'Kegiatan' };

export default async function Kegiatan({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  return (
    <PostAdmin
      tabel="kegiatan" judul="Kegiatan" fotoKey="foto" isiKey="deskripsi" isiLabel="Deskripsi" denganStatus={false}
      searchParams={await searchParams} simpan={simpanKegiatan} hapusAksi={hapusKegiatan}
    />
  );
}
