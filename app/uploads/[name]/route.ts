import { getAdmin } from '@/lib/auth';
import { baca, isPrivat, mime, namaValid, GAMBAR } from '@/lib/uploads';

const notFound = () => new Response('Tidak ditemukan', { status: 404 });

/** Sajikan file unggahan. Berkas pendaftar (privat) hanya untuk admin dan tidak di-cache. */
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!namaValid(name)) return notFound();
  const privat = isPrivat(name);
  if (privat && !(await getAdmin())) return notFound();
  const ext = name.slice(name.lastIndexOf('.') + 1);
  if (!GAMBAR.includes(ext) && ext !== 'pdf') return notFound();
  const data = await baca(name);
  if (!data) return notFound();
  return new Response(new Uint8Array(data), {
    headers: {
      'Content-Type': mime(ext),
      'Cache-Control': privat ? 'private, no-store' : 'public, max-age=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
