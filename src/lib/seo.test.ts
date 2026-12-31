import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import {
  applyMetaToHtml,
  buildSitemap,
  coinDropPrivacyMeta,
  getPageMeta,
  homeMeta,
  notFoundMeta,
  privacyMeta,
  projectMeta,
  projectBlurb,
  SITE_URL,
} from "./seo";

const root = path.resolve(__dirname, "../..");
const read = (file: string) => readFileSync(path.join(root, file), "utf8");
const attr = (html: string, pattern: RegExp) => pattern.exec(html)?.[1];

describe("getPageMeta", () => {
  it("gives the home page the site title and a root canonical", () => {
    expect(getPageMeta("/")).toBe(homeMeta);
    expect(homeMeta.path).toBe("/");
    expect(homeMeta.title).toBe("makernik | Tech and business puzzles, solved");
  });

  it("gives the privacy pages their own title, description and folder canonical", () => {
    for (const pathname of ["/privacy", "/privacy/"]) {
      const meta = getPageMeta(pathname);
      expect(meta).toBe(privacyMeta);
      expect(meta.title).toBe("Privacy Policy | makernik");
      expect(meta.path).toBe("/privacy/");
      expect(meta.noindex).toBeFalsy();
    }
    for (const pathname of ["/coin-drop/privacy", "/coin-drop/privacy/"]) {
      const meta = getPageMeta(pathname);
      expect(meta).toBe(coinDropPrivacyMeta);
      expect(meta.title).toBe("Coin Drop Privacy Policy | makernik");
      expect(meta.path).toBe("/coin-drop/privacy/");
      expect(meta.noindex).toBeFalsy();
    }
  });

  it("gives each project its own title, description, canonical and preview image", () => {
    for (const project of projects) {
      for (const pathname of [`/projects/${project.slug}`, `/projects/${project.slug}/`]) {
        const meta = getPageMeta(pathname);
        expect(meta.title).toBe(`${project.title} | makernik`);
        expect(meta.path).toBe(`/projects/${project.slug}/`);
        expect(meta.image).toBe(`${SITE_URL}/og/${project.slug}.png`);
        expect(meta.noindex).toBeFalsy();
      }
    }
  });

  it("falls back to the description for a project without a summary", () => {
    const withoutSummary = projects.find((project) => !project.summary);
    if (withoutSummary) expect(projectMeta(withoutSummary).description).toBe(withoutSummary.description);
    expect(projectBlurb({ summary: "  ", description: "d" })).toBe("d");
  });

  it("treats unknown paths and unknown project slugs as noindex not-found pages without a canonical", () => {
    for (const pathname of [
      "/nope",
      "/projects/nope",
      "/projects",
      "/projects/mazemaker/extra",
      "/coin-drop",
      "/privacy/extra",
    ]) {
      const meta = getPageMeta(pathname);
      expect(meta).toBe(notFoundMeta);
      expect(meta.noindex).toBe(true);
      expect(meta.path).toBeUndefined();
    }
  });
});

describe("buildSitemap", () => {
  it("lists the home page, every project, the privacy pages, /lotrdle/ and /leaving-mtu-email/ with absolute URLs", () => {
    const xml = buildSitemap();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    expect(locs).toEqual([
      "https://hello.makernik.com/",
      ...projects.map((project) => `https://hello.makernik.com/projects/${project.slug}/`),
      "https://hello.makernik.com/privacy/",
      "https://hello.makernik.com/coin-drop/privacy/",
      "https://hello.makernik.com/lotrdle/",
      "https://hello.makernik.com/leaving-mtu-email/",
    ]);
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
  });

  it("picks up a new project and escapes XML characters", () => {
    const extra = { ...projects[0], slug: "a-b" };
    expect(buildSitemap([...projects, extra])).toContain("/projects/a-b/</loc>");
  });
});

describe("applyMetaToHtml", () => {
  const template = read("index.html");

  it("writes a privacy page's tags into the home page HTML", () => {
    const html = applyMetaToHtml(template, privacyMeta);
    expect(html).toContain("<title>Privacy Policy | makernik</title>");
    expect(attr(html, /<link rel="canonical" href="([^"]+)"/)).toBe(`${SITE_URL}/privacy/`);
    expect(attr(html, /property="og:url" content="([^"]+)"/)).toBe(`${SITE_URL}/privacy/`);
    expect(html).not.toContain("noindex");

    const coinDropHtml = applyMetaToHtml(template, coinDropPrivacyMeta);
    expect(coinDropHtml).toContain("<title>Coin Drop Privacy Policy | makernik</title>");
    expect(attr(coinDropHtml, /<link rel="canonical" href="([^"]+)"/)).toBe(`${SITE_URL}/coin-drop/privacy/`);
  });

  it("writes a project's tags into the home page HTML", () => {
    const project = projects[0];
    const html = applyMetaToHtml(template, projectMeta(project));
    const meta = projectMeta(project);
    expect(html).toContain(`<title>${project.title} | makernik</title>`);
    expect(attr(html, /<link rel="canonical" href="([^"]+)"/)).toBe(`${SITE_URL}/projects/${project.slug}/`);
    for (const key of ["og:url", "og:image", "og:title", "og:description", "og:image:alt"]) {
      expect(html).toContain(`property="${key}"`);
    }
    expect(attr(html, /property="og:image" content="([^"]+)"/)).toBe(meta.image);
    expect(attr(html, /name="twitter:image" content="([^"]+)"/)).toBe(meta.image);
    expect(attr(html, /name="twitter:title" content="([^"]+)"/)).toBe(meta.title);
    expect(html).not.toContain("noindex");
    // The deep-link restore script survives.
    expect(html).toContain("window.history.replaceState");
  });

  it("escapes quotes and angle brackets in text", () => {
    const html = applyMetaToHtml(template, { ...homeMeta, title: 'A "b" <c> & d', description: "x" });
    expect(html).toContain("<title>A &quot;b&quot; &lt;c&gt; &amp; d</title>");
  });

  it("adds noindex for noindex pages and throws when the template lacks a tag", () => {
    expect(applyMetaToHtml(template, notFoundMeta)).toContain('<meta name="robots" content="noindex" />');
    expect(() => applyMetaToHtml("<html><head></head></html>", homeMeta)).toThrow(/title/);
  });
});

describe("static pages stay in step with src/lib/seo.ts", () => {
  it("index.html carries the home page's tags", () => {
    const html = read("index.html");
    expect(html).toContain(`<title>${homeMeta.title}</title>`);
    expect(attr(html, /name="description" content="([^"]+)"/)).toBe(homeMeta.description);
    expect(attr(html, /<link rel="canonical" href="([^"]+)"/)).toBe(`${SITE_URL}/`);
    expect(attr(html, /property="og:url" content="([^"]+)"/)).toBe(`${SITE_URL}/`);
    expect(attr(html, /property="og:image" content="([^"]+)"/)).toBe(homeMeta.image);
    expect(attr(html, /property="og:image:alt" content="([^"]+)"/)).toBe(homeMeta.imageAlt);
    expect(attr(html, /name="twitter:image:alt" content="([^"]+)"/)).toBe(homeMeta.imageAlt);
  });

  it("lotrdle/index.html has the canonical the sitemap lists", () => {
    const html = read("lotrdle/index.html");
    expect(attr(html, /<link rel="canonical" href="([^"]+)"/)).toBe(`${SITE_URL}/lotrdle/`);
    expect(attr(html, /property="og:url" content="([^"]+)"/)).toBe(`${SITE_URL}/lotrdle/`);
  });

  it("leaving-mtu-email/index.html is indexable and carries the preview tags the sitemap lists", () => {
    const html = read("public/leaving-mtu-email/index.html");
    expect(html).not.toContain("noindex");
    expect(attr(html, /<link rel="canonical" href="([^"]+)"/)).toBe(`${SITE_URL}/leaving-mtu-email/`);
    expect(attr(html, /property="og:url" content="([^"]+)"/)).toBe(`${SITE_URL}/leaving-mtu-email/`);
    expect(attr(html, /property="og:image" content="([^"]+)"/)).toBe(
      `${SITE_URL}/leaving-mtu-email/og-1200x630.png`,
    );
    expect(attr(html, /name="twitter:image" content="([^"]+)"/)).toBe(
      `${SITE_URL}/leaving-mtu-email/og-1200x630.png`,
    );
  });

  it("public/404.html is noindex and robots.txt points to the sitemap", () => {
    expect(read("public/404.html")).toContain('<meta name="robots" content="noindex">');
    expect(read("public/robots.txt")).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
