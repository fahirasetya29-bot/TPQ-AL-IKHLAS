import type { ReactNode } from 'react';
import { imgUrl } from '@/lib/uploads';
import { escapeHtml } from '@/lib/util';

export function Td({ label, children }: { label: string; children?: ReactNode }) {
  return <td data-label={label}>{children}</td>;
}

export function Kosong({ kolom, children }: { kolom: number; children: ReactNode }) {
  return <tr><td colSpan={kolom} className="empty">{children}</td></tr>;
}

/** Daftar <option>; nilai terpilih diatur lewat defaultValue pada <select>. */
export function Options({ opts }: { opts: string[] }) {
  return <>{opts.map((o) => <option key={o}>{o}</option>)}</>;
}

export function Datalist({ id, opts }: { id: string; opts: string[] }) {
  return <datalist id={id}>{opts.map((o) => <option key={o} value={o} />)}</datalist>;
}

export function Badge({ s }: { s: string }) {
  const l = s === 'menunggu' ? 'Menunggu' : s === 'diterima' ? 'Diterima' : s === 'ditolak' ? 'Ditolak' : s;
  return <span className={`badge b-${escapeHtml(s)}`}>{l}</span>;
}

export function FotoInput({ label, file }: { label: ReactNode; file: string }) {
  const u = imgUrl(file);
  return (
    <label>
      {label}
      {u && <img className="prev" src={u} alt="" />}
      <input type="file" name="foto" accept="image/jpeg,image/png,image/webp" />
    </label>
  );
}
