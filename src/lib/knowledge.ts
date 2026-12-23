import postsText from "@/generated/posts-text.json";
import { isLive, posts, showDrafts } from "@/content/posts";
import {
  about,
  awards,
  bookingHref,
  caseStudies,
  experience,
  flagship,
  moreWork,
  principles,
  services,
  site,
  skills,
  testimonials,
} from "@/content/site";

export type Chunk = { id: string; title: string; url: string; text: string };

const postBodies = postsText as Record<string, string>;

function buildChunks(): Chunk[] {
  const chunks: Chunk[] = [];
  const add = (id: string, title: string, url: string, text: string) =>
    chunks.push({ id, title, url, text: text.replace(/\s+/g, " ").trim() });

  add(
    "profile",
    "Profile",
    "/about",
    `${site.name} is a ${site.role} at ${site.company}. Location: ${site.location}. Education: ${site.education}. ` +
      `${about.long.join(" ")} Open to roles: ${about.roles.join(", ")}. Current status: ${site.status}. ` +
      `Ask him about: ${about.askMeAbout.join(", ")}.`,
  );
  add(
    "contact",
    "Contact",
    "/services",
    `Email: ${site.email}. LinkedIn: ${site.social.linkedin}. GitHub: ${site.social.github}. X: ${site.social.x}. ` +
      `To book a call use: ${bookingHref}. Pricing is not published; it depends on scope and is discussed on a call.`,
  );
  for (const [i, e] of experience.entries()) {
    add(`exp-${i}`, `${e.title} at ${e.company}`, "/about", `${e.title}, ${e.company}, ${e.period}. ${e.summary} ${e.points.join(" ")} Skills: ${e.tags.join(", ")}.`);
  }
  for (const c of caseStudies) {
    const url = `/work/${c.slug}`;
    add(
      `cs-${c.slug}`,
      c.title,
      url,
      `Case study: ${c.title}. ${c.oneLiner} Role: ${c.role}. Team: ${c.team}. Duration: ${c.duration}. Outcome: ${c.outcome}. ` +
        `Metrics: ${c.metrics.map((m) => `${m.value} ${m.label}`).join("; ")}. Context: ${c.context} Problem: ${c.problem} Results: ${c.results.join(" ")}`,
    );
    add(
      `cs-${c.slug}-approach`,
      `${c.title}: approach`,
      url,
      `How ${c.title} was built: ${c.approach.map((a) => `${a.title}. ${a.body}`).join(" ")} Lessons: ${c.lessons.join(" ")} Tech stack: ${c.stack.join(", ")}.`,
    );
  }
  for (const p of moreWork) {
    add(`proj-${p.title}`, p.title, "/work", `Project: ${p.title}. ${p.summary} Role: ${p.role}. Outcome: ${p.outcome}. Tech: ${p.tags.join(", ")}.`);
  }
  for (const s of services) {
    add(
      `svc-${s.name}`,
      s.name,
      "/services",
      `Consulting engagement: ${s.name} (${s.duration}). For: ${s.forWho} Outcome: ${s.outcome} Deliverables: ${s.deliverables.join("; ")}.`,
    );
  }
  add("principles", "How Tarun works", "/services", principles.map((p) => `${p.title}: ${p.body}`).join(" "));
  add(
    "awards",
    "Awards and recognition",
    "/about",
    awards.map((a) => `${a.name} (${a.type}${a.date ? `, ${a.date}` : ""}): ${a.citation}`).join(" "),
  );
  for (const t of testimonials) {
    add(`t-${t.name}`, `Testimonial from ${t.name}`, "/about", `${t.name}, ${t.title} (${t.relation}), said: "${t.quote}"`);
  }
  add("skills", "Skills", "/about", skills.map((s) => `${s.group}: ${s.items.join(", ")}`).join(". "));
  add(
    "flagship",
    flagship.name,
    "/flagship",
    `Flagship project (${flagship.status}): ${flagship.name}. ${flagship.pitch} ${flagship.why.join(" ")} ` +
      `Pillars: ${flagship.pillars.map((p) => `${p.title}: ${p.body}`).join(" ")} ` +
      `Roadmap: ${flagship.roadmap.map((r) => `${r.phase} ${r.title} (${r.status}): ${r.detail}`).join(" ")}`,
  );
  for (const p of posts) {
    if (!showDrafts && !isLive(p)) continue;
    const body = postBodies[p.slug];
    if (!body) continue;
    body.split(/\n{2,}/).reduce<string[]>((acc, para) => {
      const last = acc[acc.length - 1];
      if (last !== undefined && last.length < 900) acc[acc.length - 1] = `${last}\n${para}`;
      else acc.push(para);
      return acc;
    }, []).forEach((part, i) => add(`post-${p.slug}-${i}`, `Article: ${p.title}`, `/writing/${p.slug}`, part));
  }
  return chunks;
}

const STOP = new Set(
  "a an and are as at be but by can do does for from has have he him his how i in is it its me my of on or our so that the their them then there these this to was we what when where which who why will with you your tarun tarun's bhardwaj tell about".split(
    " ",
  ),
);

const tokenize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9€+\-\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP.has(t));

type Index = { chunks: Chunk[]; tokens: string[][]; df: Map<string, number>; avgLen: number };
let cached: Index | null = null;

function index(): Index {
  if (cached) return cached;
  const chunks = buildChunks();
  const tokens = chunks.map((c) => tokenize(`${c.title} ${c.text}`));
  const df = new Map<string, number>();
  for (const toks of tokens) for (const t of new Set(toks)) df.set(t, (df.get(t) ?? 0) + 1);
  const avgLen = tokens.reduce((n, t) => n + t.length, 0) / tokens.length;
  cached = { chunks, tokens, df, avgLen };
  return cached;
}

// BM25 retrieval. The corpus is small, so an in-memory index is enough and needs no embedding API.
export function retrieve(query: string, k = 5): Chunk[] {
  const { chunks, tokens, df, avgLen } = index();
  const q = tokenize(query);
  const N = chunks.length;
  const k1 = 1.4;
  const b = 0.75;
  const scored = tokens.map((toks, i) => {
    let score = 0;
    for (const term of q) {
      const n = df.get(term);
      if (!n) continue;
      const tf = toks.filter((t) => t === term).length;
      if (!tf) continue;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      score += idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * toks.length) / avgLen)));
    }
    return { i, score };
  });
  const top = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((s) => chunks[s.i]);
  const profile = chunks.find((c) => c.id === "profile")!;
  return top.some((c) => c.id === "profile") ? top : [profile, ...top].slice(0, k + 1);
}
