export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="mx-auto max-w-[1360px] px-5 pb-12 pt-32 md:px-8 md:pt-40">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="display mt-5 max-w-[16ch] text-[clamp(48px,6.4vw,96px)]">{title}</h1>
      {intro && <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-muted">{intro}</p>}
      {children}
    </header>
  );
}

export function Section({ title, children, id }: { title?: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="mx-auto max-w-[1360px] px-5 py-12 md:px-8">
      {title && <h2 className="display mb-8 text-[clamp(36px,4vw,56px)]">{title}</h2>}
      {children}
    </section>
  );
}
