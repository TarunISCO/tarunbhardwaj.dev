import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/page-header";
import { site } from "@/content/site";
import { isLive, visiblePosts } from "@/content/posts";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Writing",
  description: "Field notes on shipping agentic AI in the enterprise: architecture, Text-to-SQL, evals and the lessons that only show up in production.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  const list = visiblePosts();
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title={
          <>
            Field notes from <em>production.</em>
          </>
        }
        intro="What I learn shipping agentic AI to enterprise users: the architecture decisions, the failures, and what actually moved the numbers."
      >
        <div className="mt-8 flex flex-wrap gap-2.5">
          <a href="/rss.xml" className="btn">RSS feed</a>
          <a href={site.social.x} className="btn" target="_blank" rel="noreferrer">Follow on X</a>
        </div>
      </PageHeader>

      <Section>
        {list.length === 0 ? (
          <div className="card p-8 md:p-10">
            <p className="display text-4xl">First posts are <em>on the way.</em></p>
            <p className="mt-3 text-muted">Subscribe via RSS or follow on X to get them when they land.</p>
          </div>
        ) : (
          <div className="card divide-y divide-line">
            {list.map((p) => (
              <Link
                key={p.slug}
                href={`/writing/${p.slug}`}
                className="group grid gap-3 p-6 transition hover:bg-[color-mix(in_oklab,var(--accent)_4%,transparent)] md:grid-cols-[140px_1fr_auto] md:gap-8 md:p-8"
              >
                <span className="font-mono text-xs text-muted">
                  {isLive(p) ? formatDate(p.date) : <span className="text-[var(--hot)]">{p.draft ? "DRAFT" : "SCHEDULED"}</span>}
                  <br />
                  {p.readingMinutes} min read
                </span>
                <div>
                  <h2 className="display text-3xl transition group-hover:text-accent md:text-[34px]">{p.title}</h2>
                  <p className="mt-2 max-w-[720px] leading-relaxed text-muted">{p.summary}</p>
                </div>
                <div className="flex flex-wrap content-start gap-1.5 md:max-w-[200px] md:justify-end">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
