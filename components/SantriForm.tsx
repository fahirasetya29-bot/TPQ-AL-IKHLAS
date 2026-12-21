'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { JENJANG, KUNCI_SANTRI, STATUS, type SantriState } from '@/lib/santri';
import { kelompok } from '@/lib/util';

type Props = {
  action: (prev: SantriState, fd: FormData) => Promise<SantriState>;
  initial: Record<string, string>;
  /** Mode admin: tambah penempatan (status/kelompok) dan tombol Simpan/Batal. */
  admin?: boolean;
  id?: string;
  maxTgl: string;
  fotoUrl?: string;
  adaBerkas?: boolean;
  batalHref?: string;
};

/** Vercel menolak kiriman di atas 4,5 MB, jadi ukuran diperiksa sebelum dikirim. */
function cekUkuran(input: HTMLInputElement, maksMb: number) {
  if ((input.files?.[0]?.size ?? 0) > maksMb * 1048576) {
    alert(`Ukuran file maksimal ${maksMb} MB. Silakan kecilkan dulu.`);
    input.value = '';
  }
}

export default function SantriForm({ action, initial, admin, id, maxTgl, fotoUrl, adaBerkas, batalHref }: Props) {
  const [state, formAction, pending] = useActionState(action, null);
  const v: Record<string, string> = { ...Object.fromEntries(KUNCI_SANTRI.map((k) => [k, ''])), ...initial, ...(state?.values ?? {}) };
  const kel = v.kelompok || 'Kelompok A';
  const st = v.status || 'diterima';

  return (
    <>
      {state && state.errors.length > 0 && (
        <div className="alert alert-err">
          <b>Periksa kembali:</b>
          <ul>{state.errors.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      )}
      <form action={formAction} className={`${admin ? 'panel' : 'card'} form`} autoComplete="off">
        {!admin && <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />}
        {admin && <input type="hidden" name="id" value={id ?? ''} />}
        <h3 className="fs">{admin ? 'Data santri' : 'Data calon santri'}</h3>
        <div className="row">
          <label>Nama lengkap *<input name="nama" maxLength={100} defaultValue={v.nama} required /></label>
          <label>Jenis kelamin *
            <select name="jk" defaultValue={v.jk} required>
              <option value="">Pilih</option>
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
          </label>
        </div>
        <div className="row">
          <label>Tempat lahir *<input name="tempat_lahir" maxLength={60} defaultValue={v.tempat_lahir} required /></label>
          <label>Tanggal lahir *<input type="date" name="tgl_lahir" max={maxTgl} defaultValue={v.tgl_lahir} required /></label>
        </div>
        <label>Alamat lengkap *<textarea name="alamat" rows={3} defaultValue={v.alamat} required /></label>
        <div className="row">
          <label>Asal sekolah<input name="asal_sekolah" maxLength={100} defaultValue={v.asal_sekolah} /></label>
          <label>Jenjang pendidikan
            <select name="jenjang" defaultValue={v.jenjang}>
              <option value="">Pilih</option>
              {JENJANG.map((j) => <option key={j}>{j}</option>)}
            </select>
          </label>
        </div>
        <h3 className="fs">{admin ? 'Orang tua atau wali' : 'Data orang tua atau wali'}</h3>
        <div className="row">
          <label>Nama ayah<input name="nama_ayah" maxLength={100} defaultValue={v.nama_ayah} /></label>
          <label>Nama ibu<input name="nama_ibu" maxLength={100} defaultValue={v.nama_ibu} /></label>
        </div>
        <div className="row">
          <label>Nama wali (jika ada)<input name="wali" maxLength={100} defaultValue={v.wali} /></label>
          <label>No. HP / WhatsApp *<input name="hp" inputMode="tel" maxLength={20} placeholder="08xxxxxxxxxx" defaultValue={v.hp} required /></label>
        </div>
        {admin && (
          <>
            <h3 className="fs">Penempatan</h3>
            <div className="row">
              <label>Status
                <select name="status" defaultValue={st}>{STATUS.map((s) => <option key={s}>{s}</option>)}</select>
              </label>
              <label>Kelompok
                <select name="kelompok" defaultValue={kel}>{kelompok().map((s) => <option key={s}>{s}</option>)}</select>
              </label>
            </div>
          </>
        )}
        <h3 className="fs">Berkas</h3>
        <div className="row">
          <label>
            Pas foto {admin ? <small>(JPG/PNG, maks 1 MB)</small> : '(JPG/PNG, maks 1 MB)'}
            {fotoUrl && <img className="prev" src={fotoUrl} alt="" />}
            <input type="file" name="foto" onChange={(e) => cekUkuran(e.currentTarget, 1)} accept="image/jpeg,image/png,image/webp" />
          </label>
          <label>
            Berkas KK/Akta {admin ? <small>(PDF/JPG, maks 3 MB)</small> : '(PDF/JPG, maks 3 MB)'}
            {adaBerkas && <small>Berkas sudah ada. Pilih file baru untuk menggantinya.</small>}
            <input type="file" name="berkas" onChange={(e) => cekUkuran(e.currentTarget, 3)} accept="application/pdf,image/jpeg,image/png" />
          </label>
        </div>
        {admin ? (
          <div className="btns">
            <button className="btn" disabled={pending}>{pending ? 'Menyimpan…' : 'Simpan'}</button>
            <Link className="btn btn-ghost" href={batalHref ?? '/admin/pendaftar'}>Batal</Link>
          </div>
        ) : (
          <button className="btn btn-green full" type="submit" disabled={pending}>{pending ? 'Mengirim…' : 'Kirim pendaftaran'}</button>
        )}
      </form>
    </>
  );
}
