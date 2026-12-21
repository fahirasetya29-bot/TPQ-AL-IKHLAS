'use server';

import { hapusPos, simpanPos } from '@/lib/post-actions';

const o = { tabel: 'kegiatan', fotoKey: 'foto', isiKey: 'deskripsi', denganStatus: false } as const;

export async function simpanKegiatan(fd: FormData) { await simpanPos(o, fd); }
export async function hapusKegiatan(fd: FormData) { await hapusPos(o, fd); }
