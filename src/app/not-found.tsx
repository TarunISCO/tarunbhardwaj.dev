import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-[760px] flex-col justify-center px-5 pt-28">
      <p className="font-mono text-xs text-muted">
        <span className="text-hot">404</span> · route_not_found
      </p>
      <h1 className="display mt-5 text-[clamp(48px,7vw,96px)] leading-[0.95]">
        The agent looked everywhere. <em>Nothing here.</em>
      </h1>
      <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-muted">
        This page doesn&apos;t exist, or it moved. Try one of these, or open the menu (
        <kbd className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-sm text-ink">Ctrl K</kbd>) to search.
      </p>
      <div className="mt-8 flex flex-wrap gap-2.5">
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/work" className="btn">Work</Link>
        <Link href="/writing" className="btn">Writing</Link>
        <Link href="/ask" className="btn">Ask my AI</Link>
      </div>
    </section>
  );
}
