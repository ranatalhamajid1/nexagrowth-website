# NexaGrowth

NexaGrowth is a digital growth and marketing website focused on helping businesses build their online presence. This repository contains the website application, static resources, and supporting SEO/content planning documents.

## Repository structure

- `nexagrowth-next/` — the Next.js application.
  - `src/app/` — App Router pages and route handlers.
  - `src/components/` — reusable UI components.
  - `src/data/` — structured blog, portfolio, and tools data.
  - `src/lib/` — shared utilities and SEO helpers.
  - `public/` — static assets, blog articles, tools, media, sitemap, and robots.txt.
  - `scripts/` — build-time content script (`compile-assets.js`).
- `30-day-ranking-strategy.md` — SEO execution plan and measurement targets.
- `blog-topics-roadmap.md` — planned content topics and publishing sequence.
- `internal-linking-map.md` — documented internal-linking structure.

## Tech stack

The application in `nexagrowth-next/` uses:

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

The project also uses Framer Motion, GSAP, Lenis, Lucide React, Vercel Analytics, and Vercel Speed Insights.

## Prerequisites

- Node.js 20+ (compatible with Next.js 16)
- npm

## Run locally

Open a terminal in the application directory:

```bash
cd nexagrowth-next
npm ci
npm run dev
```

The development server is available at [http://localhost:3000](http://localhost:3000).

Both `dev` and `build` run `scripts/compile-assets.js` first to generate `src/data/blogData.json` and `src/data/toolsData.json` from `public/blog/` and `public/tools/`.

## Available scripts

Run these commands from `nexagrowth-next/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Generate blog/tools data and start the development server |
| `npm run build` | Generate blog/tools data and create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

To test a production build locally:

```bash
npm run build
npm run start
```

## Main website areas

The application includes routes and resources for:

- Home, services, pricing, about, and contact
- Portfolio and case studies
- Blog and author pages
- Careers, partnerships, referrals, and project requests
- FAQs, legal information, and resources
- Browser-based tools and utilities

Static blog articles and tool pages are served from the application's `public/` directory.

## SEO and content documentation

The repository includes planning documents for the Pakistan-focused digital marketing content cluster, keyword priorities, publishing sequence, and internal linking. Treat these as planning references; validate current website content and analytics before assuming that a planned item has been published or achieved its target.

## Deployment

The repository is associated with a Vercel project. For deployment configuration, environment variables, domains, and production settings, use the connected Vercel project settings and the current deployment workflow. Do not commit secrets or credentials to this repository.

## Contributing

1. Create a feature branch from `master`.
2. Keep changes focused and describe the reason for the change.
3. Run `npm run lint` and, for application changes, `npm run build` from `nexagrowth-next/`.
4. Open a pull request with a clear summary and verification notes.

## Security

- Never commit API keys, tokens, passwords, private keys, or environment files containing secrets.
- Review dependency and configuration changes before merging.
- Report suspected security issues privately to the repository owner rather than publishing sensitive details in an issue.

## License

No open-source license is currently specified; all rights are reserved by the repository owner unless stated otherwise.

---

For the website and service information, visit [NexaGrowth](https://www.nexagrowth.xyz/).
