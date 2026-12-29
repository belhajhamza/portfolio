# Hamza Belhaj — Engineering Portfolio

Bilingual (**English / German**) portfolio and print-ready 1-page CV built with **Astro**, **TypeScript**, **Tailwind CSS v4**, and **MDX**, configured for free static hosting on **Cloudflare Workers / Pages**.

## Local Development

```bash
pnpm install
pnpm dev
```

Visit `http://localhost:4321` (English) or `http://localhost:4321/de/` (German).

## Production Build & Type Check

```bash
pnpm build
pnpm preview
```

## Updating Content as You Ship Projects

- **Profile, Experience, Education, Skills, Links:** edit [src/data/profile.ts](src/data/profile.ts).
- **UI Labels & EN/DE Copy:** edit [src/i18n/ui.ts](src/i18n/ui.ts).
- **Case Studies:** edit the MDX files in `src/content/projects/en/` and `src/content/projects/de/`.
  - When a project ships, change `status: "blueprint"` or `"in_progress"` to `status: "shipped"`, update `statusLabel`, and add `repoUrl` and `demoUrl`.
- **Printable 1-Page CV:** open `/cv` (EN) or `/de/cv` (DE) and click **Print / Save as PDF** (A4, default/none margins, browser headers/footers off).

## Deploying Free to Cloudflare (Safely)

> **Security note:** Never commit your Cloudflare Account ID, API tokens, or `.env` files to a public GitHub repository.

### Option A — GitHub Auto-Deploy (Recommended)
1. Push this folder to a public repo on GitHub (e.g. `https://github.com/belhajhamza/portfolio`).
2. In your Cloudflare dashboard → **Workers & Pages** → **Create** → connect your GitHub repo.
3. Build settings:
   - **Build command:** `pnpm build`
   - **Output directory:** `dist`
4. After deployment, update `site` in `astro.config.mjs` with your live `*.pages.dev` or `*.workers.dev` URL (or custom domain later).

### Option B — Wrangler CLI (Direct Deploy)
```bash
pnpm dlx wrangler login
pnpm build
pnpm dlx wrangler deploy
```

`wrangler login` stores authentication securely outside the repository, so `wrangler.jsonc` needs no account ID or secrets.

## Confidentiality Reminder

Before publishing, verify whether your Sopra HR Software contract / NDA allows naming specific client companies publicly. By default, this portfolio uses safe phrasing (*"a major international energy-sector client (Angola)"*) which protects you while preserving the full enterprise signal.
