import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/page-header";
import { caseStudies, moreWork } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies in enterprise multi-agent systems, agentic Text-to-SQL, RAG platforms and recommendation engines.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title={
          <>
            Systems that <em>run</em>, not slides that promise.
          </>
        }
        intro="Selected enterprise systems I've architected and led. Clients are anonymised; numbers are real. Open any case study to explore an interactive architecture diagram."
      />

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Link key={c.slug} href={`/work/${c.slug}`} className="card card-link group flex flex-col p-7 md:p-8">
              <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                <span>0{i + 1} · {c.kicker}</span>
                <span className="text-accent transition group-hover:translate-x-1">Read →</span>
              </div>
              <h2 className="display mt-6 text-4xl md:text-[44px]">{c.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{c.oneLiner}</p>
              <div className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-5 mt-8">
                {c.metrics.map((m) => (
                  <div key={m.label}>
                    <strong className="block text-lg font-medium">{m.value}</strong>
                    <span className="font-mono text-[11px] leading-tight text-muted">{m.label}</span>
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="More work">
        <div className="card divide-y divide-line">
          {moreWork.map((p) => (
            <article key={p.title} className="grid gap-3 p-6 md:grid-cols-[110px_1.1fr_1.4fr_1fr] md:gap-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent">{p.era}</span>
              <div>
                <h3 className="font-medium">{p.title}</h3>
                <p className="mt-1 font-mono text-[11px] text-muted">{p.role}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-muted">{p.summary}</p>
              <div>
                <p className="text-[15px] font-medium">{p.outcome}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 4).map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
