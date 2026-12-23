import { type NextRequest, NextResponse } from "next/server";
import { visiblePosts } from "@/content/posts";
import { caseStudies } from "@/content/site";

// With Cache Components, notFound() inside a page streams after a 200 shell.
// Checking slugs here returns a real 404 status for unknown or unpublished content.
const known = new Set([
  ...caseStudies.map((c) => `/work/${c.slug}`),
  ...visiblePosts().map((p) => `/writing/${p.slug}`),
]);

export const config = {
  matcher: ["/work/:slug", "/writing/:slug"],
};

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "");
  if (!known.has(path)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
}
