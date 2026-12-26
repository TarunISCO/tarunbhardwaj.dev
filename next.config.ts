import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Posts dated after this day stay hidden; the scheduled daily rebuild publishes them.
  env: {
    BUILD_DATE: new Date().toISOString().slice(0, 10),
    // Netlify sets URL to the site's primary address (netlify.app now, custom domain later).
    SITE_URL: process.env.URL ?? "https://tarunbhardwaj.dev",
    // "1" publishes /resume and its PDFs (set per Netlify context in netlify.toml).
    RESUME_PUBLIC: process.env.RESUME_PUBLIC ?? "",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
