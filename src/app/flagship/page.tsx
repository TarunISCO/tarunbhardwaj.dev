import type { Metadata } from "next";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { PageHeader, Section } from "@/components/page-header";
import { flagship, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Flagship",
  description: flagship.pitch,
  alternates: { canonical: "/flagship" },
};

export default function FlagshipPage() {
  return (
    <>
      <PageHeader eyebrow={`Flagship · ${flagship.status}`} title={flagship.name} intro={flagship.pitch}>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <a href={site.social.github} className="btn btn-primary" target="_blank" rel="noreferrer">
            Follow on GitHub
          </a>
          <a href={site.social.x} className="btn" target="_blank" rel="noreferrer">
            Build log on X
          </a>
        </div>
      </PageHeader>

      <Section>
        <ArchitectureDiagram diagram={flagship.diagram} label={`Architecture of ${flagship.name}`} />
      </Section>

      <Section title="Why build it">
        <div className="grid max-w-[1000px] gap-6 md:grid-cols-2">
          {flagship.why.map((w) => (
            <p key={w} className="text-lg leading-relaxed text-muted">
              {w}
            </p>
          ))}
        </div>
      </Section>

      <Section title="What's inside">
        <div className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-2 lg:grid-cols-5">
          {flagship.pillars.map((p) => (
            <div key={p.title} className="bg-panel p-6">
              <h3 className="font-medium">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Roadmap">
        <ol className="card divide-y divide-line">
          {flagship.roadmap.map((r) => (
            <li key={r.phase} className="grid items-start gap-3 p-6 md:grid-cols-[80px_1fr_2fr_140px] md:gap-6">
              <span className="font-mono text-sm text-accent">{r.phase}</span>
              <h3 className="font-medium">{r.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{r.detail}</p>
              <span className={`pill w-fit ${r.status === "In progress" ? "!border-[var(--hot)] !text-[var(--hot)]" : ""}`}>
                {r.status}
              </span>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
