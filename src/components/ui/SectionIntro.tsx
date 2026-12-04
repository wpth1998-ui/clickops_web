export function SectionIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-7">
        <p className="type-eyebrow">{eyebrow}</p>
        <h2 className="type-section mt-3">{title}</h2>
      </div>
      {lede ? <p className="type-lede max-w-[40ch] lg:col-span-5">{lede}</p> : null}
    </div>
  );
}
