// Copies the committed résumé PDFs into public/ only when they may be served.
// Production stays clean (no page, no files) until RESUME_PUBLIC=1; `npm run dev` always gets them.
import { cp, rm } from "node:fs/promises";
import { join } from "node:path";

const enabled = process.env.RESUME_PUBLIC === "1" || process.env.npm_lifecycle_event === "predev";
const dest = join(process.cwd(), "public", "resume");

await rm(dest, { recursive: true, force: true });
if (enabled) {
  await cp(join(process.cwd(), "resume", "dist"), dest, { recursive: true, filter: (f) => !f.endsWith(".json") });
}
console.log(`resume: ${enabled ? "published to public/resume" : "hidden (set RESUME_PUBLIC=1 to publish)"}`);
