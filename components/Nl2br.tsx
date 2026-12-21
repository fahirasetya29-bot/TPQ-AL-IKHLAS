import { Fragment } from 'react';

/** Teks dengan baris baru -> <br>. Aman (tanpa HTML mentah). */
export default function Nl2br({ text }: { text: string }) {
  const lines = (text ?? '').replace(/\r\n/g, '\n').split('\n');
  return (
    <>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {l}
        </Fragment>
      ))}
    </>
  );
}
