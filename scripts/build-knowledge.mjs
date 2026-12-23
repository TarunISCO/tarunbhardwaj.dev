// Extracts plain text from MDX posts so the chat API can retrieve over them without fs access at runtime.
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const dir = join(process.cwd(), "src", "content", "posts");
const out = join(process.cwd(), "src", "generated");

const toText = (md) =>
  md
    .replace(/^(import|export) .*$/gm, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#|]/g, "")
    .replace(/\r/g, "")
    .trim();

const files = (await readdir(dir)).filter((f) => f.endsWith(".mdx"));
const posts = {};
for (const f of files) posts[f.replace(/\.mdx$/, "")] = toText(await readFile(join(dir, f), "utf8"));

await mkdir(out, { recursive: true });
await writeFile(join(out, "posts-text.json"), JSON.stringify(posts, null, 2));
console.log(`knowledge: indexed ${files.length} posts`);
