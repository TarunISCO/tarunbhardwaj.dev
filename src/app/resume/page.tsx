import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader, Section } from "@/components/page-header";
import { resumes, resumeUpdated, showResume } from "@/content/resume";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Download Tarun Bhardwaj's résumé as a PDF: a 1-page résumé or a detailed CV, in three versions.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  if (!showResume) notFound();
  return (
    <>
      <PageHeader
        eyebrow="Résumé"
        title={
          <>
            Pick the <em>right</em> version.
          </>
        }
        intro="Same career, three ways of reading it. Each comes as a 1-page résumé or a detailed CV with case studies."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {resumes.map((r, idx) => (
            <article key={r.template} className="card flex flex-col overflow-hidden">
              <a
                href={r.versions[0].href}
                className="group block border-b border-line bg-[var(--bg)] p-6"
                aria-label={`Open the ${r.style} résumé for ${r.audience} (PDF)`}
              >
                <Image
                  src={r.preview}
                  alt=""
                  width={794}
                  height={1123}
                  loading={idx === 0 ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 400px, 90vw"
                  className="aspect-[210/297] w-full rounded-[4px] border border-line object-cover object-top shadow-[0_12px_32px_-18px_rgba(0,0,0,.35)] transition-transform duration-300 group-hover:-translate-y-1"
                />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <span className="eyebrow">{r.style}</span>
                <h2 className="mt-2 text-2xl font-medium tracking-tight">For {r.audience}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.blurb}</p>
                <div className="mt-auto grid gap-2 pt-6">
                  {r.versions.map((v, i) => (
                    <a key={v.file} href={v.href} download={v.file} className={`btn justify-between ${i === 0 ? "btn-primary" : ""}`}>
                      <span>{v.label}</span>
                      <span className="font-mono text-[11px] opacity-70">
                        PDF · {v.pages} {v.pages === 1 ? "page" : "pages"} ↓
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 font-mono text-xs text-muted">Last updated {formatDate(resumeUpdated)}</p>
      </Section>
    </>
  );
}
