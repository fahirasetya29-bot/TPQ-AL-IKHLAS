import { imgUrl } from '@/lib/uploads';

export default function Thumb({ file, alt }: { file: string; alt: string }) {
  const u = imgUrl(file);
  return u ? (
    <div className="thumb"><img loading="lazy" src={u} alt={alt} /></div>
  ) : (
    <div className="thumb"><i lang="ar">ق</i></div>
  );
}
