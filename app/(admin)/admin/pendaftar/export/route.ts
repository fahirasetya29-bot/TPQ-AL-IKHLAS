import { getAdmin } from '@/lib/auth';
import { urutPendaftar } from '@/lib/pendaftar';
import { cfg } from '@/lib/db';
import { escapeHtml as e, g, qp, today, tgl } from '@/lib/util';

export async function GET(req: Request) {
  if (!(await getAdmin())) return new Response(null, { status: 303, headers: { Location: '/login' } });
  const url = new URL(req.url);
  const sp = Object.fromEntries(url.searchParams.entries());
  const rows = await urutPendaftar(sp);

  if (qp(sp, 'format') === 'excel') {
    const kol = ['No', 'Nama', 'JK', 'Tempat Lahir', 'Tgl Lahir', 'Alamat', 'Asal Sekolah', 'Jenjang', 'Ayah', 'Ibu', 'Wali', 'HP', 'Kelompok', 'Tahun', 'Status', 'Waktu Daftar'];
    const key = [null, 'nama', 'jk', 'tempat_lahir', 'tgl_lahir', 'alamat', 'asal_sekolah', 'jenjang', 'nama_ayah', 'nama_ibu', 'wali', 'hp', 'kelompok', 'tahun', 'status', 'dibuat'];
    let b = "\uFEFF<html><head><meta charset='utf-8'></head><body><table border='1'><tr>";
    for (const k of kol) b += `<th style="background:#0c4a3c;color:#fff">${e(k)}</th>`;
    b += '</tr>';
    rows.forEach((r, n) => {
      b += '<tr>';
      for (const k of key) b += `<td style="mso-number-format:'\\@'">${k === null ? n + 1 : e(g(r, k))}</td>`;
      b += '</tr>';
    });
    b += '</table></body></html>';
    return new Response(b, {
      headers: {
        'Content-Type': 'application/vnd.ms-excel; charset=utf-8',
        'Content-Disposition': `attachment; filename="pendaftar-${today()}.xls"`,
      },
    });
  }

  const nama = await cfg('nama');
  let b =
    '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Data pendaftar</title><style>' +
    'body{font:12px/1.4 Arial,sans-serif;margin:24px;color:#111}h1{font-size:18px;margin:0}p{margin:2px 0 14px;color:#555}' +
    'table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:5px 6px;text-align:left;vertical-align:top}th{background:#0c4a3c;color:#fff}' +
    'tr:nth-child(even) td{background:#f1f6f3}.no{margin-bottom:14px}@media print{.no{display:none}body{margin:0}}@page{size:A4 landscape;margin:12mm}' +
    '</style></head><body><div class="no"><button type="button" onclick="window.print()">Cetak atau simpan sebagai PDF</button></div>' +
    `<h1>Data pendaftar santri – ${e(nama)}</h1><p>Dicetak: ${tgl(today())}. Total: ${rows.length} data</p><table><tr>`;
  for (const k of ['No', 'Nama', 'JK', 'TTL', 'Jenjang', 'Orang tua/wali', 'HP', 'Kelompok', 'Tahun', 'Status']) b += `<th>${k}</th>`;
  b += '</tr>';
  rows.forEach((r, n) => {
    const ortu = [g(r, 'nama_ayah'), g(r, 'nama_ibu'), g(r, 'wali')].filter((s) => s.trim()).join(' / ');
    b += `<tr><td>${n + 1}</td><td>${e(g(r, 'nama'))}</td><td>${e(g(r, 'jk'))}</td><td>${e(g(r, 'tempat_lahir'))}, ${tgl(g(r, 'tgl_lahir'), true)}</td>` +
      `<td>${e(g(r, 'jenjang'))}</td><td>${e(ortu)}</td><td>${e(g(r, 'hp'))}</td><td>${e(g(r, 'kelompok'))}</td><td>${e(g(r, 'tahun'))}</td><td>${e(g(r, 'status'))}</td></tr>`;
  });
  b += '</table><script>window.addEventListener("load",function(){setTimeout(function(){window.print()},400)})</script></body></html>';
  return new Response(b, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store' } });
}
