import Link from "next/link";
import { nav, site } from "@/content/site";
import { showResume } from "@/content/resume";
import { PaletteButton } from "./command-palette";
import { ThemeToggle } from "./theme";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label={`${site.name}, home`}>
          <i aria-hidden className="relative h-5 w-5 rounded-md border-2 border-ink after:absolute after:inset-[3px] after:rounded-[2px] after:bg-accent" />
          {site.handle}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 text-sm">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hidden rounded-lg px-3 py-2 text-muted hover:bg-panel hover:text-ink lg:block">
              {n.label}
            </Link>
          ))}
          {showResume && (
            <Link href="/resume" className="hidden rounded-lg px-3 py-2 text-muted hover:bg-panel hover:text-ink md:block">
              Résumé
            </Link>
          )}
          <Link href="/ask" className="hidden rounded-lg px-3 py-2 text-muted hover:bg-panel hover:text-ink sm:block">
            Ask my AI
          </Link>
          <PaletteButton className="ml-1" />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
