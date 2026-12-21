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
DNS stays at Porkbun; only the `hello` CNAME changes.

The build needs no changes: `npm run build` writes `dist/`, `public/404.html` (deep-link
fallback for React Router) and the `/lotrdle/` page work the same on Cloudflare Pages.
`.node-version` pins Node 20 for the Cloudflare build, matching deploy.yml.

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git →
   `makernik/makernik-s-creative-hub`, production branch `main`.
   Build command `npm run build`, output directory `dist`.
2. Check the site on the `*.pages.dev` address it gives (home, a deep link like
   `/projects/mazemaker`, and `/lotrdle/`).
3. Pages project → Custom domains → add `hello.makernik.com`. Cloudflare shows the
   CNAME target (`<project>.pages.dev`).
4. Porkbun DNS: change `hello` CNAME from `makernik.github.io` to `<project>.pages.dev`.
   Wait for Cloudflare to show the domain Active with a certificate.
5. Only then, in GitHub: Settings → Pages → remove the custom domain and unpublish; remove
   `.github/workflows/deploy.yml` and `public/CNAME` in a PR.
6. Make the repo private. ci.yml will then count against Actions minutes (it is small);
   trim it to pull requests only if minutes get tight.

Rollback before step 5: point the `hello` CNAME back at `makernik.github.io`.
