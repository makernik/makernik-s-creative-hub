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

## Moving hosting to Cloudflare (keeps hello.makernik.com)

Goal: Cloudflare builds and serves the site, so GitHub Actions no longer deploys it and the
repo can go private without using Actions minutes or artifact storage for deploys.
DNS stays at Porkbun; only the `hello` CNAME changes.

Set up as a Cloudflare **Worker with static assets** (Workers Builds connected to this repo),
configured by `wrangler.jsonc`: `npm run build`, then `dist/` is deployed as assets with
single-page-application fallback, so React Router deep links load directly. Cloudflare's
Git import requires Vite 6+, so Vite is on 6.x. `.node-version` pins Node 20.

1. Done: Workers & Pages → Create → import `makernik/makernik-s-creative-hub`
   (Worker `makernik-s-creative-hub`). Each branch/PR gets a preview build.
2. Merge the prep PR, then check the production `*.workers.dev` address
   (home, a deep link like `/projects/mazemaker`, and `/lotrdle/`).
3. Worker → Settings → Domains & Routes → add custom domain `hello.makernik.com`.
   DNS is at Porkbun, not Cloudflare, so either move makernik.com's nameservers to
   Cloudflare (needed for a Worker custom domain) or keep Porkbun and use a route
   through a Cloudflare-managed zone. Decide before changing anything.
4. Once Cloudflare serves hello.makernik.com with a certificate: GitHub → Settings → Pages →
   remove the custom domain and unpublish; remove `.github/workflows/deploy.yml` and
   `public/CNAME` in a PR.
5. Make the repo private. Trim ci.yml to pull requests only to keep Actions use small.
6. Optional: turn on Cloudflare Web Analytics (cookie-free).

Rollback before step 4: GitHub Pages is still serving; nothing changes until DNS does.
