export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { ensureSeed } = await import('./lib/seed');
    try {
      await ensureSeed();
    } catch (e) {
      console.error('[TPQ] Gagal menyiapkan data awal:', e);
    }
  }
}
