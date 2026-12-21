export default function PageHero({ judul, sub }: { judul: string; sub?: string }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <h1>{judul}</h1>
        {sub && sub.trim() && <p>{sub}</p>}
      </div>
    </section>
  );
}
