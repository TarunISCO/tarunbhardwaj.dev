import Link from "next/link";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <p className="display text-4xl">
            Have a process that should <em>run itself?</em>
          </p>
          <a href={`mailto:${site.email}`} className="link mt-4 inline-block font-mono text-sm">
            {site.email}
          </a>
        </div>
        <div className="grid content-start gap-2 text-sm">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">Site</span>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-muted hover:text-ink">
              {n.label}
            </Link>
          ))}
          <Link href="/ask" className="text-muted hover:text-ink">
            Ask my AI
          </Link>
        </div>
        <div className="grid content-start gap-2 text-sm">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">Elsewhere</span>
          <a href={site.social.linkedin} className="text-muted hover:text-ink" rel="me noopener" target="_blank">
            LinkedIn
          </a>
          <a href={site.social.github} className="text-muted hover:text-ink" rel="me noopener" target="_blank">
            GitHub
          </a>
          <a href={site.social.x} className="text-muted hover:text-ink" rel="me noopener" target="_blank">
            X / Twitter
          </a>
          <a href="/rss.xml" className="text-muted hover:text-ink">
            RSS
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1360px] flex-wrap justify-between gap-2 border-t border-line px-5 py-5 font-mono text-xs text-muted md:px-8">
        <span>
          {site.name} · {site.location}
        </span>
        <span className="flex items-center gap-2">
          <i aria-hidden className="status-dot !h-1.5 !w-1.5" /> status: all systems nominal
        </span>
      </div>
    </footer>
  );
}
