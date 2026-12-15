import { readFileSync } from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import { Resvg } from "@resvg/resvg-js";

/**
 * Renders the 1200x630 link-preview card for a project: the brand Open Graph template (lockup, navy
 * pattern panel, copper dimension rule, drafting-hand address) with the tagline replaced by the project's
 * name and summary. The text is outlined from the same self-hosted fonts the site uses, so the PNG looks
 * the same on any machine and no system font is needed.
 *
 * scripts/seo/og-base.svg is makernik/brand v1.1.1 templates/og-1200x630.svg with the two tagline groups
 * replaced by the <!--CARD_TEXT--> marker. Its colours (#E9E4DA, #192A3A, #9B6347, #41464A) are the brand
 * hex values from the template: ivory, ink navy, copper and graphite. The text colours added here are
 * read from the same --makernik-* tokens the site uses (src/styles/makernik/colors.css).
 */

export interface CardInput {
  title: string;
  /** Short line under the name. The caller falls back to the description when a summary is missing. */
  blurb: string;
  /** Small label above the name, for example "Web App". */
  kind?: string;
}

const LEFT = 80;
const MAX_WIDTH = 660; // the navy panel starts at x = 780
const KICKER_BASELINE = 214;
const BOTTOM = 424; // keep clear of the copper rule at y = 446

type Fonts = { display: opentype.Font; body: opentype.Font; mono: opentype.Font };

function loadFont(root: string, pkg: string, file: string): opentype.Font {
  const buffer = readFileSync(path.join(root, "node_modules/@fontsource", pkg, "files", file));
  return opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer);
}

function loadFonts(root: string): Fonts {
  return {
    // Brand type system: display = Space Grotesk 500, body = IBM Plex Sans 400, label = IBM Plex Mono 400.
    display: loadFont(root, "space-grotesk", "space-grotesk-latin-500-normal.woff"),
    body: loadFont(root, "ibm-plex-sans", "ibm-plex-sans-latin-400-normal.woff"),
    mono: loadFont(root, "ibm-plex-mono", "ibm-plex-mono-latin-400-normal.woff"),
  };
}

function loadTokens(root: string): Record<string, string> {
  const css = readFileSync(path.join(root, "src/styles/makernik/colors.css"), "utf8");
  const tokens: Record<string, string> = {};
  for (const match of css.matchAll(/--(makernik-[a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)) tokens[match[1]] = match[2];
  return tokens;
}

function token(tokens: Record<string, string>, name: string): string {
  const value = tokens[name];
  if (!value) throw new Error(`og-card: token --${name} not found in colors.css`);
  return value;
}

const opts = (tracking: number) => ({ kerning: true, letterSpacing: tracking });

const width = (font: opentype.Font, text: string, size: number, tracking: number) =>
  font.getAdvanceWidth(text, size, opts(tracking));

/** Greedy word wrap. The last allowed line ends in an ellipsis when the text does not fit. */
export function wrap(font: opentype.Font, text: string, size: number, tracking: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  let index = 0;
  for (; index < words.length; index++) {
    const next = line ? `${line} ${words[index]}` : words[index];
    if (width(font, next, size, tracking) <= MAX_WIDTH || !line) {
      line = next;
      continue;
    }
    if (lines.length === maxLines - 1) break;
    lines.push(line);
    line = words[index];
  }
  if (index < words.length) {
    // Ran out of lines: fit as many words as possible with an ellipsis.
    let clipped = [line, ...words.slice(index)].join(" ");
    while (clipped.length > 1 && width(font, `${clipped}…`, size, tracking) > MAX_WIDTH) {
      clipped = clipped.replace(/\s*\S+$/, "").trim() || clipped.slice(0, -1);
    }
    line = `${clipped}…`;
  }
  if (line) lines.push(line);
  return lines;
}

function textPath(font: opentype.Font, text: string, x: number, y: number, size: number, tracking: number, fill: string) {
  const d = font.getPath(text, x, y, size, opts(tracking)).toPathData(2);
  return `<path d="${d}" fill="${fill}"/>`;
}

/** The SVG text layer (all outlines) that replaces the template's tagline. Exported for tests. */
export function cardTextLayer(fonts: Fonts, tokens: Record<string, string>, input: CardInput): string {
  const ink = token(tokens, "makernik-ink-navy");
  const secondary = token(tokens, "makernik-text-secondary");
  const copper = token(tokens, "makernik-copper-text");
  const parts: string[] = [];

  const kicker = `PROJECT${input.kind ? ` · ${input.kind}` : ""}`.toUpperCase();
  parts.push(textPath(fonts.mono, kicker, LEFT, KICKER_BASELINE, 20, 0.08, copper));

  // Name: the largest size (88 down to 56) that fits on one line; otherwise two lines at 56.
  let size = 88;
  while (size > 56 && width(fonts.display, input.title, size, -0.02) > MAX_WIDTH) size -= 4;
  const titleLines = wrap(fonts.display, input.title, size, -0.02, 2);
  let baseline = KICKER_BASELINE + 22 + size * 0.74;
  for (const line of titleLines) {
    parts.push(textPath(fonts.display, line, LEFT, baseline, size, -0.02, ink));
    baseline += size * 1.08;
  }

  // Summary: IBM Plex Sans 400, 30px on a 40px line, as many lines as fit above the rule.
  baseline += -size * 1.08 + size * 0.08 + 46;
  const lineHeight = 40;
  const maxLines = Math.max(1, Math.min(3, Math.floor((BOTTOM - baseline) / lineHeight) + 1));
  for (const line of wrap(fonts.body, input.blurb, 30, 0, maxLines)) {
    parts.push(textPath(fonts.body, line, LEFT, baseline, 30, 0, secondary));
    baseline += lineHeight;
  }
  return `<g id="card-text">${parts.join("")}</g>`;
}

export interface CardRenderer {
  render(input: CardInput): Buffer;
}

export function createCardRenderer(root: string): CardRenderer {
  const fonts = loadFonts(root);
  const tokens = loadTokens(root);
  const base = readFileSync(path.join(root, "scripts/seo/og-base.svg"), "utf8");
  if (!base.includes("<!--CARD_TEXT-->")) throw new Error("og-card: og-base.svg lost its <!--CARD_TEXT--> marker");
  return {
    render(input) {
      const svg = base.replace("<!--CARD_TEXT-->", () => cardTextLayer(fonts, tokens, input));
      const resvg = new Resvg(svg, {
        fitTo: { mode: "width", value: 1200 },
        font: { loadSystemFonts: false },
      });
      return resvg.render().asPng();
    },
  };
}
