// Renders the résumé templates in resume/ to PDFs + preview images in resume/dist/ (run locally, commit the output).
// Uses an installed Chrome or Edge via playwright-core; Netlify never runs this.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const src = join(process.cwd(), "resume");
const out = join(src, "dist");
const resumes = JSON.parse(await readFile(join(src, "resumes.json"), "utf8"));

async function launch() {
  for (const channel of ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel });
    } catch {}
  }
  throw new Error("Neither Chrome nor Edge found. Install one, or set a channel in scripts/build-resume.mjs.");
}

const pdfPages = (buf) => (buf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) ?? []).length;

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 2 });
const problems = [];
const manifest = { updated: new Date().toISOString().slice(0, 10), files: {} };

for (const r of resumes) {
  for (const v of r.versions) {
    const url = pathToFileURL(join(src, `${r.template}.html`)).href + (v.full ? "?v=full" : "");
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => window.__pages !== undefined);

    const file = join(out, v.file);
    await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
    const buf = await readFile(file);
    const pages = pdfPages(buf);
    manifest.files[v.file] = { pages, kb: Math.round(buf.length / 1024) };
    if (!v.full && pages !== 1) problems.push(`${v.file}: ${pages} pages (must be 1)`);

    if (!v.full) {
      await page.addStyleTag({ content: ".toolbar, .pagebreak { display: none !important } .sheet { margin: 0 !important; box-shadow: none !important }" });
      await page.locator("#cv").screenshot({ path: join(out, `${r.template}.png`) });
    }
    console.log(`resume: ${v.file} (${pages} page${pages > 1 ? "s" : ""})`);
  }
}

await browser.close();
await writeFile(join(out, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
if (problems.length) {
  console.error(`\nresume: layout problems\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
