'use server';

import { hapusPos, simpanPos } from '@/lib/post-actions';

const o = { tabel: 'berita', fotoKey: 'gambar', isiKey: 'isi', denganStatus: true } as const;

export async function simpanBerita(fd: FormData) { await simpanPos(o, fd); }
export async function hapusBerita(fd: FormData) { await hapusPos(o, fd); }
