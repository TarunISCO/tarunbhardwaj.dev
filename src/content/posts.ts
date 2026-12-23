export type Post = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  // ISO date (YYYY-MM-DD). Set when publishing.
  date: string | null;
  draft: boolean;
  readingMinutes: number;
};

export const posts: Post[] = [
  {
    slug: "why-agent-pocs-never-ship",
    title: "Why most enterprise agent POCs never ship (and the 5 things that fix it)",
    summary:
      "The demo works. The pilot stalls. Here is what separates agent systems that reach production from the ones that stay in a slide deck.",
    tags: ["Agents", "Architecture", "Production"],
    date: "2026-12-09",
    draft: false,
    readingMinutes: 7,
  },
  {
    slug: "text-to-sql-in-the-enterprise",
    title: "Text-to-SQL in the enterprise: what actually breaks at scale",
    summary:
      "Generating SQL is the easy part. Business definitions, ambiguous questions and validation are where enterprise Text-to-SQL succeeds or fails.",
    tags: ["Text-to-SQL", "Agents", "Data"],
    date: "2026-12-16",
    draft: false,
    readingMinutes: 7,
  },
  {
    slug: "hybrid-ranking-statistics-first-llm-second",
    title: "Hybrid ranking: statistics first, LLM second",
    summary:
      "Why I let deterministic scoring do the heavy lifting and use the LLM for re-ranking and explanation when prioritising sales opportunities.",
    tags: ["Ranking", "LLMs", "Explainability"],
    date: null,
    draft: true,
    readingMinutes: 6,
  },
  {
    slug: "building-clue",
    title: "From €10.2B of data to sales action: building CLUE",
    summary:
      "How a lakehouse, a configurable rules engine and a decision to ship inside Salesforce turned fragmented data into 410K+ qualified opportunities.",
    tags: ["Data Engineering", "Recommendation", "Case Study"],
    date: "2026-12-23",
    draft: false,
    readingMinutes: 8,
  },
  {
    slug: "evals-before-agents",
    title: "Evals before agents: how I make AI trustworthy for business users",
    summary:
      "Business users don't adopt AI because it's clever. They adopt it because they can check it. Evaluation is how you earn that.",
    tags: ["Evals", "Trust", "Agents"],
    date: null,
    draft: true,
    readingMinutes: 6,
  },
];

export const showDrafts = process.env.NODE_ENV !== "production";

const buildDate = process.env.BUILD_DATE ?? "9999-12-31";

export function isLive(p: Post): p is Post & { date: string } {
  return !p.draft && !!p.date && p.date <= buildDate;
}

export function visiblePosts() {
  return posts
    .filter((p) => showDrafts || isLive(p))
    .sort((a, b) => (b.date ?? "9999").localeCompare(a.date ?? "9999"));
}

export function publishedPosts() {
  return posts.filter(isLive).sort((a, b) => b.date.localeCompare(a.date));
}
