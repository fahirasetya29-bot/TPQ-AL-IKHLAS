'use client';

import type { ReactNode } from 'react';

/** Form dengan dialog konfirmasi sebelum dikirim (mis. hapus data). */
export default function ConfirmForm({
  action,
  message,
  children,
}: {
  action: (formData: FormData) => void | Promise<void>;
  message: string;
  children: ReactNode;
}) {
  return (
    <form action={action} onSubmit={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      {children}
    </form>
  );
}
