import { DetailPos, judulPos } from '@/components/PostList';

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P) {
  return { title: await judulPos('kegiatan', (await params).id) };
}

export default async function KegiatanDetail({ params }: P) {
  return <DetailPos tabel="kegiatan" id={(await params).id} fotoKey="foto" isiKey="deskripsi" hanyaTerbit={false} />;
}
