import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLive, visiblePosts } from "@/content/posts";
import { bookingHref, site } from "@/content/site";
import { formatDate } from "@/lib/format";

// Cache Components requires at least one param; this placeholder resolves to a 404.
const PLACEHOLDER = "coming-soon";

export function generateStaticParams() {
  const slugs = visiblePosts().map((p) => ({ slug: p.slug }));
  return slugs.length ? slugs : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = visiblePosts().find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/writing/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date ?? undefined },
  };
}

export default async function PostPage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const post = visiblePosts().find((p) => p.slug === slug);
  if (!post) notFound();
  const { default: Body } = await import(`@/content/posts/${post.slug}.mdx`);

  return (
    <article className="mx-auto max-w-[760px] px-5 pb-12 pt-32 md:pt-40">
      <Link href="/writing" className="font-mono text-xs text-muted hover:text-ink">
        ← All writing
      </Link>
      <p className="mt-8 font-mono text-xs text-muted">
        {isLive(post) ? (
          formatDate(post.date)
        ) : (
          <span className="text-[var(--hot)]">{post.draft ? "DRAFT" : "SCHEDULED"} · not published</span>
        )}{" "}
        ·{" "}
        {post.readingMinutes} min read
      </p>
      <h1 className="display mt-4 text-[clamp(40px,5.4vw,68px)]">{post.title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">{post.summary}</p>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {post.tags.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <hr className="my-10 border-line" />
      <div className="prose-t">
        <Body />
      </div>
      <hr className="my-12 border-line" />
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-serif text-2xl leading-snug">
          Working on something like this? <em>Let&apos;s talk.</em>
        </p>
        <div className="flex gap-2.5">
          <a href={bookingHref} className="btn btn-primary">Book a call</a>
          <a href={site.social.x} className="btn" target="_blank" rel="noreferrer">Follow</a>
        </div>
      </div>
    </article>
  );
}
