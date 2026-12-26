import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import { CommandPalette, type PaletteItem } from "@/components/command-palette";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { visiblePosts } from "@/content/posts";
import { showResume } from "@/content/resume";
import { bookingHref, caseStudies, nav, site } from "@/content/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, url: site.url },
  twitter: { card: "summary_large_image", creator: "@tarunisco", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#08090c" },
  ],
};

const themeInit = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

const paletteItems: PaletteItem[] = [
  { group: "Pages", label: "Home", href: "/" },
  ...nav.map((n) => ({ group: "Pages", label: n.label, href: n.href })),
  { group: "Pages", label: "Ask my AI", hint: "RAG chatbot", href: "/ask" },
  ...(showResume ? [{ group: "Pages", label: "Résumé", hint: "PDF downloads", href: "/resume" }] : []),
  ...caseStudies.map((c) => ({ group: "Case studies", label: c.title, hint: c.outcome, href: `/work/${c.slug}` })),
  ...visiblePosts().map((p) => ({ group: "Writing", label: p.title, href: `/writing/${p.slug}` })),
  { group: "Actions", label: "Book an architecture call", href: bookingHref },
  { group: "Actions", label: "Copy email address", hint: site.email, action: "email" },
  { group: "Actions", label: "Toggle light / dark theme", action: "theme" },
  { group: "Elsewhere", label: "LinkedIn", href: site.social.linkedin },
  { group: "Elsewhere", label: "GitHub", href: site.social.github },
  { group: "Elsewhere", label: "X / Twitter", href: site.social.x },
];

const cfBeacon = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-panel focus:px-4 focus:py-2">
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <CommandPalette items={paletteItems} email={site.email} />
        {cfBeacon && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfBeacon })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
