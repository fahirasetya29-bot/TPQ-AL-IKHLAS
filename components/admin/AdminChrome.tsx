'use client';

import { useEffect } from 'react';

/** Perilaku laci menu admin di HP (tombol burger, latar gelap, tombol Esc). */
export default function AdminChrome() {
  useEffect(() => {
    const side = document.getElementById('side');
    const scrim = document.querySelector('[data-scrim]');
    const toggle = (force?: boolean) => {
      if (!side) return;
      const open = typeof force === 'boolean' ? force : !side.classList.contains('open');
      side.classList.toggle('open', open);
      scrim?.classList.toggle('show', open);
    };
    const onClick = (e: Event) => {
      const t = e.target as Element;
      if (t.closest('[data-drawer]')) toggle();
      else if (t.closest('[data-scrim]')) toggle(false);
      else if (t.closest('#side a')) toggle(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') toggle(false); };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);
  return null;
}
