import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader, Section } from "@/components/page-header";
import { showResume } from "@/content/resume";
import { about, awards, experience, site, skills, testimonials } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: about.short,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={
          <>
            Trust is <em>the product.</em>
          </>
        }
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
          <div>
            <Image
              src="/images/tarun.jpg"
              alt={`Portrait of ${site.name}`}
              width={720}
              height={720}
              priority
              className="aspect-square w-full rounded-[14px] border border-line object-cover"
            />
            <dl className="mt-6 grid gap-3 font-mono text-xs">
              {[
                ["Now", `${site.role} · ${site.company}`],
                ["Based", site.location],
                ["Education", site.education],
                ["Status", site.status],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[90px_1fr] gap-2">
                  <dt className="uppercase tracking-wider text-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={site.social.linkedin} className="pill !text-ink hover:border-accent" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={site.social.github} className="pill !text-ink hover:border-accent" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={site.social.x} className="pill !text-ink hover:border-accent" target="_blank" rel="noreferrer">X ↗</a>
              <a href={`mailto:${site.email}`} className="pill !text-ink hover:border-accent">Email</a>
              {showResume && (
                <Link href="/resume" className="pill !text-ink hover:border-accent">Résumé (PDF) ↓</Link>
              )}
            </div>
          </div>
          <div className="max-w-[720px]">
            {about.long.map((p, i) => (
              <p key={i} className={`leading-relaxed ${i === 0 ? "text-2xl" : "mt-5 text-lg text-muted"}`}>
                {p}
              </p>
            ))}
            <h2 className="eyebrow mt-12">Ask me about</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {about.askMeAbout.map((a) => (
                <span key={a} className="tag">{a}</span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Experience">
        <ol className="relative grid gap-10 border-l border-line pl-8">
          {experience.map((e) => (
            <li key={`${e.company}-${e.period}`} className="relative">
              <span
                className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full ${e.current ? "bg-[var(--hot)]" : "bg-line"}`}
                aria-hidden
              />
              <p className="font-mono text-xs text-muted">{e.period}</p>
              <h3 className="mt-1 text-xl font-medium">
                {e.title} <span className="text-muted">· {e.company}</span>
              </h3>
              <p className="mt-2 max-w-[760px] leading-relaxed text-muted">{e.summary}</p>
              <ul className="mt-4 grid max-w-[760px] gap-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {e.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="What clients say">
        <div className="grid gap-4 lg:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="card p-7 md:p-8">
              <blockquote className="font-serif text-xl leading-snug md:text-2xl">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 font-mono text-xs text-muted">
                <span className="text-ink">{t.name}</span> · {t.title} · {t.relation}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Recognition">
        <div className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {awards.map((a, i) => (
            <div key={i} className="bg-panel p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium">{a.name}</h3>
                <span className="font-mono text-[11px] text-muted">
                  {a.type}
                  {a.date ? ` · ${a.date}` : ""}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.citation}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Toolkit">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {skills.map((s) => (
            <div key={s.group}>
              <h3 className="eyebrow">{s.group}</h3>
              <ul className="mt-4 grid gap-1.5 text-[15px]">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
