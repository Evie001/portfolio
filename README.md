# Portfolio website

A one-page freelance portfolio with case studies, built with React, TypeScript, Vite and Three.js.

## Run it on your computer

Needs [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev        # opens a live preview at http://localhost:5173
```

## Edit your content (no layout code needed)

| What | File |
| --- | --- |
| Name, headline, contact email, booking link, services, process, about | `src/data/site.ts` |
| Projects, case studies, which ones are featured or approved | `src/data/projects.ts` |
| Screenshots | put originals in `source-images/<project-slug>/`, then run `npm run images` |
| Link-preview picture | `scripts/og-image.mjs`, then run `npm run og` |

Lines marked `TODO` are placeholders to confirm.

Projects with `approved: false` show only while `showUnapprovedProjects` is `true` in `site.ts`.
Set it to `false` before publishing.

## Build and check

```bash
npm run build      # production files in dist/
npm run preview    # serves dist/ at http://localhost:4173
npm run check      # (with preview running) browser checks at phone and desktop sizes,
                   # reduced motion and no-WebGL. Needs Chrome; set CHROME_PATH if needed.
```

`dist/` is a plain static site: upload it to GitHub Pages, Netlify, Vercel or any web host.
All paths are relative, so it also works from a sub-folder.

## How it's built

- `src/components/heroScene.ts` draws the 3D gallery. It loads separately, after the text,
  and only on wider screens with motion allowed and WebGL available.
  Everyone else sees the static version of the same composition (`Hero.tsx`).
- Case studies open at `#case-<slug>`, so the site needs no server routing.
