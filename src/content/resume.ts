import list from "../../resume/resumes.json";
import manifest from "../../resume/dist/manifest.json";

// PDFs are generated locally (npm run resume) and only copied into public/ when RESUME_PUBLIC=1 (see scripts/sync-resume.mjs).
export const showResume = process.env.RESUME_PUBLIC === "1" || process.env.NODE_ENV !== "production";

const files: Record<string, { pages: number; kb: number }> = manifest.files;

export const resumeUpdated = manifest.updated;

export const resumes = list.map((r) => ({
  ...r,
  preview: `/resume/${r.template}.png`,
  versions: r.versions.map((v) => ({ ...v, href: `/resume/${v.file}`, ...files[v.file] })),
}));
