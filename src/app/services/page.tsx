import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/page-header";
import { about, bookingHref, principles, services, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Agentic AI architecture and delivery engagements: readiness reviews, blueprints, multi-agent POCs and production builds.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Give me a process. <em>I&apos;ll give you an agent team.</em>
          </>
        }
        intro="Four ways to work together, from a two-week review to a production build. Each one ends with something you can run, measure or hand to your team."
      >
        <div className="mt-8 flex flex-wrap gap-2.5">
          <a href={bookingHref} className="btn btn-approve">
            Book an architecture call
          </a>
          <a href={`mailto:${site.email}`} className="btn">
            {site.email}
          </a>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s, i) => (
            <article key={s.name} className="card flex flex-col p-7 md:p-8">
              <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                <span>0{i + 1}</span>
                <span className="pill">{s.duration}</span>
              </div>
              <h2 className="display mt-6 text-4xl">{s.name}</h2>
              <p className="mt-3 leading-relaxed text-muted">{s.forWho}</p>
              <ul className="mb-8 mt-6 grid gap-2.5">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-line pt-5 text-[15px] font-medium">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ok">Outcome · </span>
                {s.outcome}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="How I work">
        <div className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <div key={p.title} className="bg-panel p-6">
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-medium">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="card grid gap-8 p-8 md:grid-cols-[1.2fr_1fr] md:p-10">
          <div>
            <span className="eyebrow">Hiring?</span>
            <p className="display mt-4 text-4xl">
              I&apos;m also open to <em>full-time</em> roles.
            </p>
            <p className="mt-4 max-w-[520px] leading-relaxed text-muted">
              Remote-first, worldwide. I&apos;m most useful where AI has to meet messy enterprise data and real users.
            </p>
          </div>
          <div className="flex flex-col justify-between gap-6">
            <div className="flex flex-wrap gap-2">
              {about.roles.map((r) => (
                <span key={r} className="pill !text-ink">
                  {r}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a href={site.social.linkedin} className="btn btn-primary" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <Link href="/about" className="btn">
                Background →
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
