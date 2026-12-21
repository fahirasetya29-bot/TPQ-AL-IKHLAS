import { DetailPos, judulPos } from '@/components/PostList';

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P) {
  return { title: await judulPos('berita', (await params).id) };
}

export default async function BeritaDetail({ params }: P) {
  return <DetailPos tabel="berita" id={(await params).id} fotoKey="gambar" isiKey="isi" hanyaTerbit />;
}
