import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { bookingHref, caseStudies } from "@/content/site";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: c.title, description: c.oneLiner, alternates: { canonical: `/work/${c.slug}` } };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = caseStudies.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const c = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article>
      <header className="mx-auto max-w-[1360px] px-5 pt-32 md:px-8 md:pt-40">
        <Link href="/work" className="font-mono text-xs text-muted hover:text-ink">
          ← All work
        </Link>
        <span className="eyebrow mt-8 flex">{c.kicker}</span>
        <h1 className="display mt-5 max-w-[18ch] text-[clamp(44px,6vw,88px)]">{c.title}</h1>
        <p className="mt-6 max-w-[720px] text-xl leading-relaxed text-muted">{c.oneLiner}</p>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-4">
          {[
            ["Role", c.role],
            ["Team", c.team],
            ["Duration", c.duration],
            ["Outcome", c.outcome],
          ].map(([k, v]) => (
            <div key={k} className="bg-panel p-5">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{k}</dt>
              <dd className="mt-1.5 font-medium leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section className="mx-auto mt-12 max-w-[1360px] px-5 md:px-8">
        <ArchitectureDiagram diagram={c.diagram} label={`Interactive architecture diagram for ${c.title}`} />
        <p className="mt-3 font-mono text-[11px] text-muted">
          Click a component for details, or run a sample request through the system. Simplified for confidentiality.
        </p>
      </section>

      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 py-16 md:px-8 lg:grid-cols-[280px_1fr] lg:gap-20">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="grid gap-6">
            {c.metrics.map((m) => (
              <div key={m.label}>
                <strong className="display block text-5xl">{m.value}</strong>
                <span className="font-mono text-[11px] text-muted">{m.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-1.5">
            {c.stack.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </aside>

        <div className="max-w-[760px]">
          <h2 className="eyebrow">Context</h2>
          <p className="mt-4 text-lg leading-relaxed">{c.context}</p>
          <h2 className="eyebrow mt-12">The problem</h2>
          <p className="mt-4 text-lg leading-relaxed">{c.problem}</p>

          <h2 className="eyebrow mt-12">Approach</h2>
          <ol className="mt-6 grid gap-6">
            {c.approach.map((a, i) => (
              <li key={a.title} className="grid grid-cols-[40px_1fr] gap-2">
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-medium">{a.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{a.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="eyebrow mt-12">Results</h2>
          <ul className="mt-5 grid gap-3">
            {c.results.map((r) => (
              <li key={r} className="flex gap-3 text-lg leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ok" aria-hidden />
                {r}
              </li>
            ))}
          </ul>

          <h2 className="eyebrow mt-12">What I learned</h2>
          <div className="mt-5 grid gap-4">
            {c.lessons.map((l) => (
              <p key={l} className="border-l-2 border-[var(--hot)] pl-5 font-serif text-2xl leading-snug">
                {l}
              </p>
            ))}
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="card flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
          <p className="display text-4xl">
            Need something like this <em>on your data?</em>
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a href={bookingHref} className="btn btn-primary">
              Book an architecture call
            </a>
            <Link href={`/work/${next.slug}`} className="btn">
              Next: {next.title} →
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
