import PostAdmin from '@/components/admin/PostAdmin';
import { requireAdmin } from '@/lib/auth';
import { hapusBerita, simpanBerita } from './actions';

export const metadata = { title: 'Berita dan informasi' };

export default async function Berita({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  return (
    <PostAdmin
      tabel="berita" judul="Berita dan informasi" fotoKey="gambar" isiKey="isi" isiLabel="Isi berita" denganStatus
      searchParams={await searchParams} simpan={simpanBerita} hapusAksi={hapusBerita}
    />
  );
}
