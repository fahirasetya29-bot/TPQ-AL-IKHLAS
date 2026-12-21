import { DaftarPos } from '@/components/PostList';

export const metadata = { title: 'Berita dan informasi' };

export default function Berita() {
  return <DaftarPos tabel="berita" judul="Berita dan informasi" sub="Kabar dan pengumuman terbaru" fotoKey="gambar" isiKey="isi" hanyaTerbit />;
}
