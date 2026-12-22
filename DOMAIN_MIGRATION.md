# Domain migration plan (GitHub Pages)

This site is a personal creative portfolio and landing page. To reduce
the GitHub Pages custom-domain takeover risk, host it on a subdomain and
keep the apex domain under direct control (redirect only).

## Recommended subdomain
- **hello.makernik.com** (friendly, landing-page vibe)

### Alternatives
- **www.makernik.com** (classic default)
- **portfolio.makernik.com** (descriptive and clear)
- **studio.makernik.com** (creative brand feel)

## Migration checklist
1. Pick the subdomain (default: **hello.makernik.com**).
2. Create DNS record:
   - **CNAME** `hello` -> `makernik.github.io`
3. Keep apex domain managed outside GitHub Pages:
   - Redirect `makernik.com` -> `https://hello.makernik.com`
4. Update **public/CNAME** to the chosen subdomain.
5. In GitHub Pages settings:
   - Source: **GitHub Actions**
   - Custom domain: the chosen subdomain
6. Wait for HTTPS certificate to issue (often 15-60 minutes).

## Moving hosting to Cloudflare Pages (keeps hello.makernik.com)

Goal: Cloudflare builds and serves the site, so GitHub Actions no longer deploys it and the
repo can go private without using Actions minutes or artifact storage for deploys.

**DNS stays at Porkbun for now**, because makernik.com email (Zoho) is in use for the LLC and
moving nameservers risks mail. Pages allows a custom subdomain with a plain CNAME from
outside DNS; Workers custom domains do not. Revisit Workers after DNS moves to Cloudflare
(see "Later" below).

Build: `npm run build` → `dist/`. Vite is on 6.x (Cloudflare's Git import needs 6+).
`.node-version` pins Node 20. `public/404.html` handles React Router deep links; `/lotrdle/`
and the SEO pages are real files.

1. Cloudflare → Workers & Pages → Create. The wizard defaults to Workers; use the
   **Pages** option ("Looking to deploy Pages? Get started" at the bottom) →
   Import an existing Git repository → `makernik/makernik-s-creative-hub`.
   Production branch `main`, framework preset None (or Vite), build command
   `npm run build`, output directory `dist`.
2. Check the `*.pages.dev` address (home, `/projects/mazemaker`, `/lotrdle/`).
3. Pages project → Custom domains → add `hello.makernik.com`. Cloudflare shows the CNAME
   target (`<project>.pages.dev`).
4. Porkbun: change the `hello` CNAME from `makernik.github.io` to `<project>.pages.dev`.
   Touch no other record (MX, SPF, DKIM for Zoho stay as they are). Wait for Active + certificate.
5. Then GitHub → Settings → Pages → remove the custom domain and unpublish; remove
   `.github/workflows/deploy.yml` and `public/CNAME` in a PR.
6. Make the repo private. Trim ci.yml to pull requests only.
7. Optional: Pages → Metrics → turn on Web Analytics (cookie-free).

Rollback before step 5: point the `hello` CNAME back at `makernik.github.io`.

### Later: Workers and Cloudflare DNS
Once email is settled, moving makernik.com's nameservers to Cloudflare (copy and verify the
Zoho MX/SPF/DKIM/DMARC records first) would allow Workers static assets, which needs a
`wrangler.jsonc` with `assets.directory: ./dist` and SPA not-found handling.
