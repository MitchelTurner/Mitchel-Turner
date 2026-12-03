# Mitchel Turner — Journalism Website

Personal journalism site for [Mitchel Turner](https://mitchelturner.com/) — local reporting on politics, community, and island life in Ketchikan, Alaska.

| | |
|---|---|
| **Production** | https://mitchelturner.com/ |
| **Staging** | https://mitchelt86.sg-host.com/ |
| **Contact** | hello@mitchelturner.com |

## Features

- **Hero & Headline Ticker** — Brand-forward Rain Coast hero with rotating featured headlines
- **About Me** — Bio, mission, and portrait
- **Tip Line & Records Guide** — Send a tip or learn how to request public records in Alaska
- **Latest Coverage** — Filterable story cards (politics, community, investigation, maritime)
- **Public Meetings Board** — Expandable agendas for borough, school board, city council, and planning commission
- **Investigation Files** — Folder-style dossier browser with document listings
- **Reading** — Notes on books, and the ideas they leave behind
- **Ambient rain** — Canvas atmosphere in the background

## Tech stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide icons

## Development

Requires **Node.js 20+**.

```bash
npm install
npm run dev
```

| Script | What it does |
|--------|----------------|
| `npm run dev` | Local dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build |
| `npm run pack` | Build + zip for manual SiteGround upload |
| `npm run lint` | ESLint |

## Editing content

Seasonal status and the Southeast Conference notes live in `src/data/site.ts`.

Reading notes — mostly books, and the ideas they leave behind — are one markdown file each:

```
src/reading/your-note.md
```

Copy `src/reading/template.md`, rename the copy, and delete the `draft: true` line when the note should go on the site. `template.md` itself never publishes.

```yaml
---
title: Title of the note
summary: One or two sentences on the idea, not the plot.
book: Book Title
author: Author Name
topics: ideas, place
date: 2026-12-02
draft: true
---
```

`book` and `author` are optional. Leave them out when a note isn’t about one book. `topics` is a comma-separated list, and the newest note leads the shelf.

In the body, a blank line starts a new paragraph. `##` is a heading, `>` is a pull quote, `-` is a list, and `*italic*` / `**bold**` work inside a paragraph.

Portrait and static assets go in `public/` (e.g. `mitchel-turner.jpg`).

## Project layout

```
src/
  App.tsx                 # Page shell and routes
  components/             # Home, reading shelf, essay, connect
  data/site.ts            # Status and Southeast Conference notes
  reading/                # One markdown file per note
public/                   # Static assets copied into the build
scripts/pack-siteground.sh
.github/workflows/        # CI + SiteGround deploy
```

## Deploy to SiteGround

**Recommended:** Connect SiteGround Git to the **`siteground`** branch (not `main`).  
GitHub Actions builds the site automatically on every push to `main` and publishes the built files to that branch.

See **[DEPLOY-SITEGROUND.md](./DEPLOY-SITEGROUND.md)** for full setup, staging vs production paths, and troubleshooting.

Manual fallback:

```bash
npm run pack
```

Upload `siteground-upload.zip` to `public_html` and extract.
