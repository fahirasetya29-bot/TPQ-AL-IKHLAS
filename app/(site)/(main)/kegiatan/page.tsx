import { DaftarPos } from '@/components/PostList';

export const metadata = { title: 'Kegiatan' };

export default function Kegiatan() {
  return <DaftarPos tabel="kegiatan" judul="Kegiatan" sub="Dokumentasi kegiatan santri" fotoKey="foto" isiKey="deskripsi" hanyaTerbit={false} />;
}
