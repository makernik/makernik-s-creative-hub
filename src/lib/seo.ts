import { getProjectBySlug, projects } from "../data/projects";
import type { Project } from "../types/project";

/**
 * Page metadata (title, description, canonical URL, link-preview image, indexing) in one place.
 *
 * It is used three ways, so a page says the same thing everywhere:
 *  - in the browser, `applyMetaToDocument` updates the tags as you move between routes;
 *  - at build time, `applyMetaToHtml` writes the tags into dist/projects/<slug>/index.html and the privacy pages;
 *  - at build time, `buildSitemap` lists every page.
 * This file only holds strings and DOM calls, so the build plugin (scripts/seo) can import it too.
 */

export const SITE_URL = "https://hello.makernik.com";
export const SITE_NAME = "makernik";
export const SITE_TITLE = "makernik | Tech and business puzzles, solved";
export const SITE_DESCRIPTION =
  "Make and Print mazes at home with MazeMaker. Other apps, physical builds, and a way to hire makernik.";
export const SITE_IMAGE = `${SITE_URL}/og-image.png`;
export const SITE_IMAGE_ALT = "makernik: Tech and business puzzles, solved";

export interface PageMeta {
  title: string;
  description: string;
  /**
   * Canonical path as GitHub Pages finally serves it. Folder pages (/projects/x/, /lotrdle/) end in a
   * slash, because Pages redirects the no-slash URL to the slash one. Omitted on pages that must not be
   * indexed: a canonical link on a noindex page sends search engines two opposite signals.
   */
  path?: string;
  /** Absolute URL of the 1200x630 link-preview image. */
  image: string;
  imageAlt: string;
  noindex?: boolean;
}

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/** URL of a project's generated link-preview image. The build writes it to dist/og/<slug>.png. */
export const projectOgImagePath = (project: Pick<Project, "slug">) => `/og/${project.slug}.png`;

/** The one line that describes a project in search results and previews. Hidelog has no summary yet. */
export const projectBlurb = (project: Pick<Project, "summary" | "description">) =>
  project.summary?.trim() || project.description;

export const homeMeta: PageMeta = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
  image: SITE_IMAGE,
  imageAlt: SITE_IMAGE_ALT,
};

export const notFoundMeta: PageMeta = {
  title: "Page not found | makernik",
  description: "That page doesn’t exist.",
  image: SITE_IMAGE,
  imageAlt: SITE_IMAGE_ALT,
  noindex: true,
};

export const privacyMeta: PageMeta = {
  title: "Privacy Policy | makernik",
  description:
    "How MakerNik handles information when you visit hello.makernik.com, the MakerNik portfolio site.",
  path: "/privacy/",
  image: SITE_IMAGE,
  imageAlt: SITE_IMAGE_ALT,
};

export const coinDropPrivacyMeta: PageMeta = {
  title: "Coin Drop Privacy Policy | makernik",
  description:
    "Coin Drop does not collect or share your personal information. It works offline, has no ads, and does not need an account.",
  path: "/coin-drop/privacy/",
  image: SITE_IMAGE,
  imageAlt: SITE_IMAGE_ALT,
};

/** React app pages that are not projects. Folder paths end in a slash, like project pages. */
export const appPages: { path: string; meta: PageMeta }[] = [
  { path: "/privacy/", meta: privacyMeta },
  { path: "/coin-drop/privacy/", meta: coinDropPrivacyMeta },
];

export function projectMeta(project: Project): PageMeta {
  return {
    title: `${project.title} | ${SITE_NAME}`,
    description: projectBlurb(project),
    path: `/projects/${project.slug}/`,
    image: absoluteUrl(projectOgImagePath(project)),
    imageAlt: `${project.title} on makernik: ${projectBlurb(project)}`,
  };
}

/** Pages that are not part of the React app but belong in the sitemap. Keep in step with lotrdle/index.html and public/leaving-mtu-email/index.html. */
export const staticPages: { path: string }[] = [{ path: "/lotrdle/" }, { path: "/leaving-mtu-email/" }];

/** Metadata for a React Router pathname. Unknown paths and unknown project slugs are not-found (noindex). */
export function getPageMeta(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return homeMeta;
  if (clean === "/privacy") return privacyMeta;
  if (clean === "/coin-drop/privacy") return coinDropPrivacyMeta;
  const match = /^\/projects\/([^/]+)$/.exec(clean);
  if (match) {
    const project = getProjectBySlug(decodeURIComponent(match[1]));
    if (project) return projectMeta(project);
  }
  return notFoundMeta;
}

// ---- sitemap ----------------------------------------------------------------------------------------

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function sitemapPaths(list: Project[] = projects): string[] {
  return [
    "/",
    ...list.map((project) => `/projects/${project.slug}/`),
    ...appPages.map((page) => page.path),
    ...staticPages.map((page) => page.path),
  ];
}

export function buildSitemap(list: Project[] = projects): string {
  const urls = sitemapPaths(list)
    .map((path) => `  <url>\n    <loc>${escapeXml(absoluteUrl(path))}</loc>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// ---- static HTML (build time) -----------------------------------------------------------------------

const escapeAttr = escapeXml;

function replaceOnce(html: string, pattern: RegExp, replacement: string, what: string): string {
  if (!pattern.test(html)) throw new Error(`seo: could not find ${what} in the HTML template`);
  return html.replace(pattern, () => replacement);
}

const metaTag = (attr: "name" | "property", key: string) =>
  new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`);

/**
 * Returns `html` (the built dist/index.html) with every title, description, canonical, og:* and
 * twitter:* tag set for `meta`. Throws if a tag is missing from the template, so a renamed tag in
 * index.html fails the build instead of silently shipping the home page's text on a project page.
 */
export function applyMetaToHtml(html: string, meta: PageMeta): string {
  let out = html;
  out = replaceOnce(out, /<title>[^<]*<\/title>/, `<title>${escapeAttr(meta.title)}</title>`, "<title>");
  const set = (attr: "name" | "property", key: string, value: string) => {
    out = replaceOnce(out, metaTag(attr, key), `<meta ${attr}="${key}" content="${escapeAttr(value)}" />`, key);
  };
  set("name", "description", meta.description);
  set("property", "og:title", meta.title);
  set("property", "og:description", meta.description);
  set("property", "og:image", meta.image);
  set("property", "og:image:alt", meta.imageAlt);
  set("name", "twitter:title", meta.title);
  set("name", "twitter:description", meta.description);
  set("name", "twitter:image", meta.image);
  set("name", "twitter:image:alt", meta.imageAlt);
  if (meta.path) {
    const url = absoluteUrl(meta.path);
    set("property", "og:url", url);
    out = replaceOnce(out, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${escapeAttr(url)}" />`, "canonical link");
  }
  if (meta.noindex) {
    out = replaceOnce(out, /<\/head>/, `    <meta name="robots" content="noindex" />\n  </head>`, "</head>");
  }
  return out;
}

// ---- browser ----------------------------------------------------------------------------------------

function headTag<T extends HTMLElement>(doc: Document, selector: string, create: () => T): T {
  let el = doc.head.querySelector<T>(selector);
  if (!el) {
    el = create();
    doc.head.appendChild(el);
  }
  return el;
}

function setMeta(doc: Document, attr: "name" | "property", key: string, value: string) {
  const el = headTag<HTMLMetaElement>(doc, `meta[${attr}="${key}"]`, () => {
    const meta = doc.createElement("meta");
    meta.setAttribute(attr, key);
    return meta;
  });
  el.setAttribute("content", value);
}

/** Updates the title, description, canonical, robots and preview tags in the live document. */
export function applyMetaToDocument(meta: PageMeta, doc: Document = document) {
  doc.title = meta.title;
  setMeta(doc, "name", "description", meta.description);
  setMeta(doc, "property", "og:title", meta.title);
  setMeta(doc, "property", "og:description", meta.description);
  setMeta(doc, "property", "og:image", meta.image);
  setMeta(doc, "property", "og:image:alt", meta.imageAlt);
  setMeta(doc, "name", "twitter:title", meta.title);
  setMeta(doc, "name", "twitter:description", meta.description);
  setMeta(doc, "name", "twitter:image", meta.image);
  setMeta(doc, "name", "twitter:image:alt", meta.imageAlt);

  const canonical = doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (meta.path) {
    const url = absoluteUrl(meta.path);
    setMeta(doc, "property", "og:url", url);
    const link = canonical ?? headTag<HTMLLinkElement>(doc, 'link[rel="canonical"]', () => {
      const el = doc.createElement("link");
      el.rel = "canonical";
      return el;
    });
    link.href = url;
  } else {
    canonical?.remove();
    doc.head.querySelector('meta[property="og:url"]')?.remove();
  }

  const robots = doc.head.querySelector('meta[name="robots"]');
  if (meta.noindex) setMeta(doc, "name", "robots", "noindex");
  else robots?.remove();
}
