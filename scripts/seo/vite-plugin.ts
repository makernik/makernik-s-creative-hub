import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { projects } from "../../src/data/projects";
import {
  appPages,
  applyMetaToHtml,
  buildSitemap,
  projectBlurb,
  projectMeta,
  projectOgImagePath,
} from "../../src/lib/seo";
import { createCardRenderer } from "./og-card";

/**
 * After the build, from the project list in src/data/projects.ts:
 *  - dist/projects/<slug>/index.html: dist/index.html with that project's title, description, canonical,
 *    og:* and twitter:* tags. GitHub Pages serves these as real files, so shared links and direct visits
 *    do not go through public/404.html.
 *  - dist/privacy/index.html and dist/coin-drop/privacy/index.html: the same treatment for the privacy
 *    policy pages, so a direct visit returns HTTP 200.
 *  - dist/og/<slug>.png: the project's 1200x630 link-preview card.
 *  - dist/sitemap.xml: /, every project page, the privacy pages, /lotrdle/, and /leaving-mtu-email/.
 * Adding a project to projects.ts is all it takes to get the project page, preview image and sitemap entry.
 */
export function seoPlugin(): Plugin {
  let root = process.cwd();
  let outDir = "dist";
  return {
    name: "makernik-seo",
    apply: "build",
    enforce: "post",
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexPath = path.join(outDir, "index.html");
      if (!existsSync(indexPath)) return; // the build failed earlier; let that error show
      const template = readFileSync(indexPath, "utf8");
      const renderer = createCardRenderer(root);

      for (const page of appPages) {
        const pageDir = path.join(outDir, ...page.path.split("/").filter(Boolean));
        mkdirSync(pageDir, { recursive: true });
        writeFileSync(path.join(pageDir, "index.html"), applyMetaToHtml(template, page.meta));
      }

      for (const project of projects) {
        const pageDir = path.join(outDir, "projects", project.slug);
        mkdirSync(pageDir, { recursive: true });
        writeFileSync(path.join(pageDir, "index.html"), applyMetaToHtml(template, projectMeta(project)));

        // Text card only until a project has a real screenshot to design a card around.
        const png = renderer.render({
          title: project.title,
          blurb: projectBlurb(project),
          kind: project.tags[0],
        });
        const imagePath = path.join(outDir, projectOgImagePath(project));
        mkdirSync(path.dirname(imagePath), { recursive: true });
        writeFileSync(imagePath, png);
      }

      writeFileSync(path.join(outDir, "sitemap.xml"), buildSitemap(projects));
      console.log(
        `seo: wrote ${projects.length} project page(s), ${appPages.length} privacy page(s), ${projects.length} preview image(s) and sitemap.xml`,
      );
    },
  };
}
