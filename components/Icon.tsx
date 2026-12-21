const ICON: Record<string, string> = {
  dash: "<rect x='3' y='3' width='7' height='9' rx='1.5'/><rect x='14' y='3' width='7' height='5' rx='1.5'/><rect x='14' y='12' width='7' height='9' rx='1.5'/><rect x='3' y='16' width='7' height='5' rx='1.5'/>",
  santri: "<circle cx='9' cy='8' r='3.5'/><path d='M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5'/><path d='M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.5 5.2'/>",
  ustadzah: "<path d='M12 3 2 8l10 5 10-5-10-5Z'/><path d='M6 10.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-5.5'/><path d='M22 8v6'/>",
  info: "<circle cx='12' cy='12' r='9'/><path d='M12 11v5M12 7.6v.1'/>",
  jam: "<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3.5 2'/>",
  bintang: "<path d='m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z'/>",
  berita: "<path d='M4 5h13a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Z'/><path d='M19 9h1.5A1.5 1.5 0 0 1 22 10.5V18a1 1 0 0 1-3 1M8 9h7M8 13h7M8 16h4'/>",
  kunci: "<circle cx='8' cy='15' r='4'/><path d='m11 12 9-9M16 7l3 3M14 9l2 2'/>",
  keluar: "<path d='M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4M16 8l4 4-4 4M20 12H9'/>",
  luar: "<path d='M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5'/>",
  menu: "<path d='M4 7h16M4 12h16M4 17h16'/>",
  tutup: "<path d='m6 6 12 12M18 6 6 18'/>",
  cari: "<circle cx='11' cy='11' r='6.5'/><path d='m16 16 4 4'/>",
  tambah: "<path d='M12 5v14M5 12h14'/>",
  unduh: "<path d='M12 4v11M7 11l5 5 5-5M5 20h14'/>",
  lokasi: "<path d='M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z'/><circle cx='12' cy='9.5' r='2.5'/>",
  telp: "<path d='M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1Z'/>",
  wa: "<path d='M4 20l1.3-4.2A8 8 0 1 1 8.3 18.8L4 20Z'/><path d='M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2L9 9.5Z'/>",
};

export type IconName = keyof typeof ICON;

/** Ikon SVG bergaya garis. Isi path berasal dari konstanta di atas (bukan input pengguna). */
export default function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICON[name] ?? '' }}
    />
  );
}
