# tarunbhardwaj.dev

Personal site of Tarun Bhardwaj, GenAI Solution Architect. Built with Next.js (App Router, Cache Components), Tailwind CSS and MDX. Hosted on Netlify.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000 (drafts visible)
npm run build      # production build (drafts and future-dated posts hidden)
npm run typecheck
npm run lint
```

## Content

- Site copy, case studies, services, flagship: `src/content/site.ts`
- Posts: metadata in `src/content/posts.ts`, bodies in `src/content/posts/*.mdx`

A post is live when `draft: false` and its `date` is on or before the build date. To publish a scheduled post, push a commit on (or after) its date. Each production deploy costs Netlify credits, so batch changes and preview them on the `dev` branch first (branch deploys are free).

## Environment variables (Netlify)

| Variable | Purpose |
| --- | --- |
| `GROQ_API_KEY` | Enables the "Ask my AI" chat. Without it, the chat shows a fallback message. |
| `GROQ_MODEL` | Optional model override (default `llama-3.3-70b-versatile`). |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | Cloudflare Web Analytics token. Analytics are off when unset. |

## License

The code is MIT-licensed. The content (`src/content/`, `public/`) is © Tarun Bhardwaj, all rights reserved. See [LICENSE](./LICENSE).
