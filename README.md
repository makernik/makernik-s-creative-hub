# makernik.com

Personal creative portfolio showcasing digital and physical maker projects.

## Featured Projects

- **MazeMaker** — Make and Print mazes at home! Live at https://maze.makernik.com
- **Hidelog** — A hide tanning logbook with step-by-step guidelines. Live at https://hidelog.lovable.app

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Search and link previews

Generated at build time by `scripts/seo` from `src/data/projects.ts`, so adding a project there is all it takes:

- `dist/projects/<slug>/index.html`: the home page's HTML with that project's title, description, canonical,
  `og:*` and `twitter:*` tags. GitHub Pages serves it as a real file, so shared links and direct visits skip
  `404.html`. Pages redirects `/projects/<slug>` (no slash) to `/projects/<slug>/`.
- `dist/og/<slug>.png`: a 1200x630 text card in the brand Open Graph style (project name and summary; the
  description is used when a project has no summary).
- `dist/privacy/index.html` and `dist/coin-drop/privacy/index.html`: the same static HTML treatment for the
  privacy policy pages.
- `dist/sitemap.xml`: `/`, every project page, `/privacy/`, `/coin-drop/privacy/` and `/lotrdle/`.
  `public/robots.txt` points to it.

Page metadata lives in `src/lib/seo.ts`. In the browser the same values are applied on every route change
(`useRouteMeta`). Unknown paths and unknown project slugs are `noindex` and have no canonical link.
`index.html` and `lotrdle/index.html` carry their own tags; `src/lib/seo.test.ts` checks they match.

## License

© makernik. All rights reserved.
