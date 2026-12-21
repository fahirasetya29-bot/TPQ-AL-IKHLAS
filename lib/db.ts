import 'server-only';
import { cache } from 'react';
import { sb } from './supabase';
import type { Row } from './types';

const NUMERIK = new Set(['admin', 'berita', 'jadwal', 'kegiatan', 'pendaftar', 'ustadzah']);

function norm(o: Record<string, unknown>): Row {
  const r: Record<string, string> = {};
  for (const k of Object.keys(o)) r[k] = o[k] == null ? '' : String(o[k]);
  return r as Row;
}

function gagal(aksi: string, table: string, err: { message: string }): never {
  throw new Error(`Supabase gagal ${aksi} tabel ${table}: ${err.message}`);
}

const idValid = (table: string, id: string) => (NUMERIK.has(table) ? /^\d{1,15}$/.test(id) : id.length > 0);

/** Semua baris tabel (urut id), opsional dengan filter kesamaan. */
export async function all(table: string, eq: Record<string, string> = {}): Promise<Row[]> {
  const out: Row[] = [];
  const page = 1000;
  for (let off = 0; ; off += page) {
    let q = sb().from(table).select('*');
    for (const [k, v] of Object.entries(eq)) q = q.eq(k, v);
    const { data, error } = await q.order('id', { ascending: true }).range(off, off + page - 1);
    if (error) gagal('membaca', table, error);
    out.push(...(data ?? []).map(norm));
    if ((data?.length ?? 0) < page) break;
  }
  return out;
}

export async function get(table: string, id: string): Promise<Row | null> {
  if (!idValid(table, id)) return null;
  const { data, error } = await sb().from(table).select('*').eq('id', id).maybeSingle();
  if (error) gagal('membaca', table, error);
  return data ? norm(data) : null;
}

export async function count(table: string, eq: Record<string, string> = {}): Promise<number> {
  let q = sb().from(table).select('*', { count: 'exact', head: true });
  for (const [k, v] of Object.entries(eq)) q = q.eq(k, v);
  const { count: n, error } = await q;
  if (error) gagal('menghitung', table, error);
  return n ?? 0;
}

export async function insert(table: string, v: Record<string, string>): Promise<Row> {
  const { data, error } = await sb().from(table).insert(v).select('*').single();
  if (error) gagal('menyimpan ke', table, error);
  return norm(data!);
}

/** true bila baris ditemukan dan diubah. */
export async function update(table: string, id: string, v: Record<string, string>): Promise<boolean> {
  if (!idValid(table, id)) return false;
  const { data, error } = await sb().from(table).update(v).eq('id', id).select('id');
  if (error) gagal('mengubah', table, error);
  return (data?.length ?? 0) > 0;
}

export async function remove(table: string, id: string): Promise<void> {
  if (!idValid(table, id)) return;
  const { error } = await sb().from(table).delete().eq('id', id);
  if (error) gagal('menghapus dari', table, error);
}

// ---------- pengaturan (kunci teks -> nilai) ----------
const muatCfg = cache(async (): Promise<Record<string, string>> => {
  const rows = await all('pengaturan');
  return Object.fromEntries(rows.map((r) => [r.id, r.nilai ?? '']));
});

export async function cfg(k: string, def = ''): Promise<string> {
  const v = (await muatCfg())[k];
  return v && v.trim() ? v : def;
}

export async function cfgAll(): Promise<Record<string, string>> {
  return muatCfg();
}

export async function putCfg(k: string, nilai: string): Promise<void> {
  const { error } = await sb().from('pengaturan').upsert({ id: k, nilai }, { onConflict: 'id' });
  if (error) gagal('menyimpan ke', 'pengaturan', error);
}
