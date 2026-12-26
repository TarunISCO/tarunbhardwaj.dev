import Link from "next/link";
import { AgentConsole } from "@/components/agent-console";
import { publishedPosts } from "@/content/posts";
import { showResume } from "@/content/resume";
import { bookingHref, caseStudies, headlineMetrics, inProduction, services, site, testimonials } from "@/content/site";
import { formatDate } from "@/lib/format";

function Chapter({ stage, step, children }: { stage: number; step: string; children: React.ReactNode }) {
  return (
    <section data-stage={stage} className="chapter flex min-h-[70vh] flex-col justify-center py-10 md:min-h-[88vh] md:py-[72px]">
      <span className="eyebrow">{step}</span>
      {children}
    </section>
  );
}

const h2 = "display my-[18px] text-[clamp(40px,4.6vw,68px)] leading-none";
const p = "max-w-[560px] text-lg leading-relaxed text-muted [&_b]:font-medium [&_b]:text-ink";

export default function Home() {
  const quote = testimonials[0];
  const latest = publishedPosts().slice(0, 3);
  return (
    <>
      <div className="mx-auto grid max-w-[1360px] gap-6 px-5 md:px-8 lg:grid-cols-[1fr_1.02fr] lg:gap-14">
        <div>
          <section data-stage={0} className="chapter active flex min-h-[86vh] flex-col justify-center pt-6 lg:min-h-screen lg:pt-[110px]">
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-panel px-3 py-1.5 font-mono text-xs">
              <i className="status-dot" aria-hidden /> {site.status}
            </span>
            <h1 className="display my-6 text-[clamp(52px,7vw,108px)] leading-[0.92]">
              I build AI that does the <span className="strike">demo</span> <em>work.</em>
            </h1>
            <p className="max-w-[560px] text-[22px] font-medium leading-snug tracking-tight">
              Give me a business process. I&apos;ll give you an <span className="text-accent">agent team</span> that runs it.
            </p>
            <p className="mt-3.5 max-w-[540px] text-[17px] leading-relaxed text-muted">
              I&apos;m {site.name}, GenAI Solution Architect at {site.company}. Multi-agent systems, agentic Text-to-SQL and RAG
              platforms in production, with evals, permissions and audit trails built in.
            </p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a className="btn btn-primary" href={bookingHref}>
                Book an architecture call
              </a>
              <Link className="btn" href="/work">
                See the systems
              </Link>
              {showResume && (
                <Link className="btn" href="/resume">
                  Résumé ↓
                </Link>
              )}
            </div>
            <div className="mt-11 flex flex-wrap gap-x-[18px] gap-y-2 font-mono text-[11px] text-muted">
              <b className="font-medium text-ink">IN PRODUCTION</b>
              {inProduction.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="mt-8 hidden items-center gap-2.5 font-mono text-xs text-muted lg:flex">
              <i className="scroll-hint" aria-hidden /> scroll to run the agent on me
            </div>
          </section>

          <Chapter stage={1} step="Step 01 · Planner">
            <h2 className={h2}>
              I start by <em>decomposing</em> the business, not the prompt.
            </h2>
            <p className={p}>
              Seven years across ML and GenAI. Today I work as <b>architect, tech lead, builder and advisor in parallel</b>,
              leading 12–15 engineers across concurrent workstreams for {site.clientDescriptor}.
            </p>
          </Chapter>

          <Chapter stage={2} step="Step 02 · Data agent">
            <h2 className={h2}>
              Then I make enterprise data <em>answer questions.</em>
            </h2>
            <p className={p}>
              Agentic Text-to-SQL with validation loops and CRM write-back. And <b>CLUE</b>, a lakehouse-plus-rules engine
              that unified fragmented customer data into qualified sales opportunities.
            </p>
            <div className="mt-7 flex flex-wrap gap-9">
              {headlineMetrics.slice(0, 3).map((m) => (
                <div key={m.label}>
                  <strong className="display block text-5xl">{m.value}</strong>
                  <span className="font-mono text-[11px] text-muted">{m.label}</span>
                </div>
              ))}
            </div>
          </Chapter>

          <Chapter stage={3} step="Step 03 · Research agent">
            <h2 className={h2}>
              Give knowledge <em>a retrieval layer.</em>
            </h2>
            <p className={p}>
              The <b>Commercial Business Insights Platform</b>: conversational analytics, a document knowledge assistant and
              specialised agents for sales, pricing and funnel intelligence. Time to insight went from weeks to seconds.
            </p>
          </Chapter>

          <Chapter stage={4} step="Step 04 · Analyst">
            <h2 className={h2}>
              Turn answers into <em>decisions.</em>
            </h2>
            <p className={p}>Explainable prioritisation and planning, so the output is an action, not a chat transcript.</p>
            <div className="mt-6 grid max-w-[560px] gap-2.5">
              {caseStudies.map((c) => (
                <Link
                  key={c.slug}
                  href={`/work/${c.slug}`}
                  className="card flex items-center justify-between gap-4 rounded-[10px] px-4 py-3.5 transition hover:translate-x-1 hover:border-accent"
                >
                  {c.title}
                  <span className="shrink-0 font-mono text-[11px] text-muted">{c.metrics[0].value}</span>
                </Link>
              ))}
            </div>
          </Chapter>

          <Chapter stage={5} step="Step 05 · Verifier">
            <h2 className={h2}>
              Nothing ships <em>unverified.</em>
            </h2>
            <p className={p}>
              Citations, eval datasets, role-based tool permissions, audit trails and cost monitoring. Trust is the product.
            </p>
            <blockquote className="mt-7 max-w-[560px] border-l-2 border-[var(--hot)] pl-5 font-serif text-[28px] leading-tight">
              &ldquo;{quote.short}&rdquo;
              <cite className="mt-2.5 block font-mono text-[11px] not-italic uppercase text-muted">
                {quote.name} · {quote.title} · {quote.relation}
              </cite>
            </blockquote>
          </Chapter>

          <Chapter stage={6} step="Step 06 · Human gate">
            <h2 className={h2}>
              Your <em>approval</em> is required.
            </h2>
            <p className={p}>
              Hiring for Applied AI, FDE or Staff GenAI roles? Or need agents in production? Pick an engagement.
            </p>
            <div className="mt-6 grid max-w-[580px] grid-cols-2 gap-2.5">
              {services.map((s) => (
                <Link key={s.name} href="/services" className="card card-link rounded-[10px] p-4">
                  <b className="block font-medium">{s.name}</b>
                  <span className="font-mono text-[11px] text-muted">{s.duration}</span>
                </Link>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a className="btn btn-approve" href={bookingHref}>
                Approve · book a call
              </a>
              <Link className="btn" href="/about">
                Full background
              </Link>
            </div>
          </Chapter>
        </div>

        <aside className="sticky top-16 z-[2] -order-1 self-start py-2 lg:order-none lg:top-0 lg:flex lg:h-screen lg:items-center lg:pt-16">
          <AgentConsole />
        </aside>
      </div>

      {latest.length > 0 && (
        <section className="mx-auto mt-24 max-w-[1360px] px-5 md:px-8">
          <div className="flex items-end justify-between">
            <h2 className="display text-5xl">Field notes</h2>
            <Link href="/writing" className="link font-mono text-sm">
              All writing
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {latest.map((post) => (
              <Link key={post.slug} href={`/writing/${post.slug}`} className="card card-link p-6">
                <span className="font-mono text-[11px] text-muted">{formatDate(post.date)}</span>
                <h3 className="mt-2 text-lg font-medium leading-snug">{post.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
