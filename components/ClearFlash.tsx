'use client';

import { useEffect } from 'react';

export default function ClearFlash() {
  useEffect(() => {
    document.cookie = 'flash=; Max-Age=0; path=/';
  }, []);
  return null;
}
