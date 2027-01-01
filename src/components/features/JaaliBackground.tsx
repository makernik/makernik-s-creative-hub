import { useEffect, useRef, type CSSProperties } from "react";

type JaaliPattern = "jaali" | "star" | "rosette";

interface JaaliBackgroundProps {
  /** 0 is a still screen, 1 lifts a tile by a full lattice row. Clamped to 0–1. */
  intensity?: number;
  pattern?: JaaliPattern;
  /** The lines. Any CSS colour, var() included; the same goes for the next two. */
  color?: string;
  /** The stone. Use the page's own background colour. */
  plate?: string;
  /** The nearest lifted tiles. Ignored when `copper` is false. */
  accent?: string;
  /** When false, lifted tiles stay navy. */
  copper?: boolean;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** The makernik mark tiled as a jaali screen behind the page. Decoration only. */
const JaaliBackground = ({
  intensity = 0.35,
  pattern = "rosette",
  color = "var(--makernik-ink-navy)",
  plate = "var(--makernik-surface-bg)",
  accent = "var(--makernik-copper)",
  copper = true,
}: JaaliBackgroundProps) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<ReturnType<typeof jaali> | null>(null);
  const lifted = clamp01(intensity);
  const active = copper ? accent : color;

  useEffect(() => {
    const running = jaali(canvas.current);
    field.current = running;
    return () => running.destroy();
  }, []);

  useEffect(() => {
    field.current?.update({ intensity: lifted, pattern, copper });
  }, [lifted, pattern, color, plate, accent, copper]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 block h-screen w-full print:hidden forced-colors:hidden"
      style={
        {
          height: "100lvh",
          "--hairline-stroke": color,
          "--hairline-plate": plate,
          "--hairline-active": active,
        } as CSSProperties
      }
    />
  );
};

export default JaaliBackground;

/* ---------- the engine: the same code as in jaali-background.html ----------
 * One canvas, no dependencies. Units: u is the side of the mark's rhombus. Points are [i, j] on the 60 degree
 * lattice, y down: x = i + j / 2, y = j * H. Height runs straight up the screen at H of its length.
 */
const H = Math.sqrt(3) / 2;
const PLATE = 0.1; // thickness of a tile
const SLAB = 0.24; // thickness of the screen behind it, seen inside the openings
const REACH = 5.6; // from the pointer to where the lift ends: three to four tiles
const REST = 0.15; // how much navy is in the lines at rest (0 to 1)
const LEVELS = 32; // steps from rest to fully lifted that a tile is drawn in
const SPRING = 100,
  DAMPING = 18,
  LINGER = 1400;

type Point = [number, number];
type MarkTurn = [number, number, number];

// Three patterns from makernik/brand, patterns/. Each repeat is moved by a and b; a mark is [i, j, sixth-turns].
// The jaali is pattern-jaali.svg given a half turn, so that one mark in three stands exactly as the logo does.
const PATTERNS: Record<JaaliPattern, { a: Point; b: Point; marks: MarkTurn[] }> = {
  jaali: { a: [2, 2], b: [-2, 4], marks: [[0, 0, 0], [0, -3, 2], [-1, -1, 4]] },
  star: { a: [6, 0], b: [0, 6], marks: [[2, 0, 0], [2, 4, 5], [0, 4, 4], [4, 0, 3], [4, 2, 2], [0, 2, 1]] },
  rosette: { a: [6, 0], b: [0, 6], marks: [[5, 4, 0], [3, 1, 5], [4, 3, 4], [1, 2, 3], [3, 5, 2], [2, 3, 1]] },
};

// The mark from its notch, and its three rhombi. An edge is listed only where it is part of the mark's outline.
const MARK: Point[] = [
  [2, -2],
  [1, -2],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
  [0, 0],
  [1, -1],
];
const RHOMBI = [
  { face: [[2, -2], [1, -2], [0, -1], [1, -1]] as Point[], edges: [0, 1, 3] },
  { face: [[1, -1], [0, -1], [-1, 0], [0, 0]] as Point[], edges: [1, 3] },
  { face: [[0, 0], [-1, 0], [-1, 1], [0, 1]] as Point[], edges: [1, 2, 3] },
];
const turn = (p: Point, n: number): Point => {
  let [i, j] = p;
  for (; n > 0; n--) [i, j] = [-j, i + j];
  return [i, j];
};
const flat = (p: Point): Point => [p[0] + p[1] / 2, p[1] * H];

type Piece = {
  cx: number;
  cy: number;
  lean: number;
  solid: [number, number, number][];
  lines: [Point, Point][];
  walls: [Point, Point][];
  drops: Point[];
};
type Shape = { outline: Point[]; pieces: Piece[]; box: [number, number, number, number] };

// Every turn of the mark, ready to draw. It is painted a rhombus at a time, further up the screen first and, within
// a row, along the lean. Whole chevrons are hooked into each other, so no order of them would be right.
const SHAPES: Shape[] = [0, 1, 2, 3, 4, 5].map((n) => {
  const outline = MARK.map((p) => flat(turn(p, n)));
  const middles = [outline[2], outline[7]].map(String); // not corners: the long arm runs straight through
  const pieces = RHOMBI.map(({ face, edges }) => {
    const pts = face.map((p) => flat(turn(p, n)));
    const cx = pts.reduce((s, p) => s + p[0], 0) / 4,
      cy = pts.reduce((s, p) => s + p[1], 0) / 4;
    const left = pts.reduce((a, b) => (b[0] < a[0] ? b : a)),
      right = pts.reduce((a, b) => (b[0] > a[0] ? b : a));
    const below = (p: Point) => p[1] > left[1] + ((right[1] - left[1]) * (p[0] - left[0])) / (right[0] - left[0]) + 1e-6;
    const upper = pts.filter((p) => p !== left && p !== right && !below(p)).sort((a, b) => a[0] - b[0]);
    const lower = pts.filter((p) => p !== left && p !== right && below(p)).sort((a, b) => b[0] - a[0]);
    const lines = edges.map((k) => [pts[k], pts[(k + 1) % 4]] as [Point, Point]);
    // A wall shows under every edge that the rhombus lies above.
    const walls = lines.filter(([a, b]) => a[1] + ((b[1] - a[1]) * (cx - a[0])) / (b[0] - a[0]) > cy);
    return {
      cx,
      cy,
      lean: Math.round(left[1] - right[1]), // 1 leans right, -1 leans left, 0 stands on its point
      solid: [...[left, ...upper, right].map((p) => [...p, 0] as [number, number, number]), ...[right, ...lower, left].map((p) => [...p, 1] as [number, number, number])],
      lines,
      walls,
      drops: [...new Map(walls.flat().filter((p) => !middles.includes(String(p))).map((p) => [String(p), p])).values()],
    };
  });
  const xs = outline.map((p) => p[0]),
    ys = outline.map((p) => p[1]);
  return { outline, pieces, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
});

const falloff = (d: number) => (d >= 1 ? 0 : (1 - d * d) ** 2);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/* distance from a point to an outline, 0 inside it */
function away(outline: Point[], x: number, y: number) {
  let near = Infinity,
    inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [ax, ay] = outline[j],
      dx = outline[i][0] - ax,
      dy = outline[i][1] - ay;
    const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
    near = Math.min(near, Math.hypot(x - ax - t * dx, y - ay - t * dy));
    if (ay > y !== ay + dy > y && x < ax + ((y - ay) / dy) * dx) inside = !inside;
  }
  return inside ? 0 : near;
}

type Ink = { line: string; low: string; wall: string };
type Mark = {
  x: number;
  y: number;
  shape: Shape;
  px: number;
  py: number;
  a: number;
  v: number;
  t: number;
  level: number;
  top: number;
  was: number;
};
type Stamp = { at: number; l: number; t: number; w: number; h: number };

function tokenColour(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function jaali(canvas: HTMLCanvasElement | null, options: { intensity?: number; pattern?: string; copper?: boolean } = {}) {
  if (!canvas) {
    return { update() {}, destroy() {} };
  }
  const opts = { intensity: 0.35, pattern: "rosette" as string, copper: true, ...options };
  opts.intensity = clamp01(opts.intensity);
  const ctx = canvas.getContext("2d", { alpha: false })!;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const rest = document.createElement("canvas"); // the screen at rest, to wipe moving tiles with
  let W = 0,
    D = 1,
    S = 40,
    hair = 1,
    marks: Mark[] = [],
    pieces: { m: Mark; piece: Piece; y: number; along: number }[] = [],
    ink: Ink[] = [],
    ground = "",
    stamps = new Map<Piece, Stamp>(),
    sheets: (HTMLCanvasElement | undefined)[] = [];
  let pointer: [number, number] | null = null,
    stale = false,
    shown = true,
    raf = 0,
    last = 0,
    timer: ReturnType<typeof setTimeout> | undefined,
    listening: AbortController | null = null;
  let fadeBottom = 0,
    fadeRamp = 1,
    fadeOn = false;

  /* ---------- colours: computed brand tokens only, mixed from those values ---------- */
  function readColours() {
    const css = getComputedStyle(canvas);
    const resolve = (name: string, token: string) => css.getPropertyValue(name).trim() || tokenColour(token);
    const plateCss = resolve("--hairline-plate", "--makernik-surface-bg");
    const lineCss = resolve("--hairline-stroke", "--makernik-ink-navy");
    const activeCss = opts.copper ? resolve("--hairline-active", "--makernik-copper") : lineCss;
    const mixCss = (from: string, to: string, t: number) => `color-mix(in srgb, ${from} ${(1 - t) * 100}%, ${to})`;
    // Lines are mixed into the plate, never see-through, so two that meet do not add up to a darker one.
    // Copper comes in over the last third of the lift.
    ink = Array.from({ length: LEVELS + 1 }, (_, i) => {
      const a = i / LEVELS,
        strength = REST + a * 0.5 * opts.intensity;
      const colourCss = mixCss(lineCss, activeCss, clamp((a - 0.62) / 0.3));
      return {
        line: mixCss(plateCss, colourCss, strength),
        low: mixCss(plateCss, colourCss, strength * 0.6),
        wall: mixCss(plateCss, lineCss, 0.045),
      };
    });
    ground = plateCss;
    sheets = [];
  }

  /* ---------- hero fade: 0 at the marked hero's bottom, full after the ramp ---------- */
  function readFade() {
    const hero = document.querySelector("[data-jaali-fade]");
    fadeOn = !!hero;
    if (!hero) {
      fadeBottom = 0;
      fadeRamp = 1;
      canvas.style.maskImage = "";
      canvas.style.webkitMaskImage = "";
      return 1;
    }
    const box = canvas.getBoundingClientRect();
    fadeBottom = hero.getBoundingClientRect().bottom - box.top;
    fadeRamp = Math.max(160, (window.innerHeight || box.height || 1) * 0.45);
    const start = fadeBottom;
    const end = fadeBottom + fadeRamp;
    const mask = `linear-gradient(to bottom, transparent ${start}px, black ${end}px)`;
    canvas.style.maskImage = mask;
    canvas.style.webkitMaskImage = mask;
    canvas.style.maskSize = "100% 100%";
    canvas.style.webkitMaskSize = "100% 100%";
    return fadeAt(canvas.clientHeight);
  }

  function fadeAt(viewY: number) {
    if (!fadeOn) return 1;
    if (viewY <= fadeBottom) return 0;
    if (viewY >= fadeBottom + fadeRamp) return 1;
    return (viewY - fadeBottom) / fadeRamp;
  }

  function latticeCovered() {
    return fadeOn && fadeAt(canvas.clientHeight) <= 0;
  }

  /* ---------- layout ---------- */
  function layout() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    D = Math.min(devicePixelRatio || 1, 2, Math.sqrt(9e6 / (w * h))); // never more than about 9 million pixels
    canvas.width = rest.width = Math.round(w * D);
    canvas.height = rest.height = Math.round(h * D);
    W = w;
    hair = Math.max(1, Math.round(D));
    // 24px a unit on a 360px phone, 38 on a laptop, 72 across a 3840px screen; then trimmed so that every row
    // of the lattice lands on whole pixels and the level lines stay sharp.
    S = Math.round(Math.min(72, Math.max(24, 18 + w * 0.014)) * H * D) / H;
    const ox = Math.round(canvas.width / 2),
      oy = (hair % 2) / 2;

    const chosen = (PATTERNS as Record<string, (typeof PATTERNS)[JaaliPattern]>)[opts.pattern] || PATTERNS.rosette;
    const { a, b, marks: unit } = chosen,
      det = a[0] * b[1] - a[1] * b[0];
    const right = canvas.width / 2 / S + 3,
      bottom = canvas.height / S + 5;
    marks = [];
    const span = Math.ceil((2 * right + bottom) * (Math.abs(a[0]) + Math.abs(a[1]) + Math.abs(b[0]) + Math.abs(b[1])) / det) + 2;
    for (let p = -span; p <= span; p++)
      for (let q = -span; q <= span; q++) {
        const ci = p * a[0] + q * b[0],
          cj = p * a[1] + q * b[1],
          [cx, cy] = flat([ci, cj]);
        if (cx < -right - 6 || cx > right + 6 || cy < -9 || cy > bottom + 6) continue;
        for (const [i, j, n] of unit) {
          const [x, y] = flat([ci + i, cj + j]),
            shape = SHAPES[n],
            box = shape.box;
          if (x + box[2] < -right || x + box[0] > right || y + box[3] < -1 || y + box[1] > bottom) continue;
          marks.push({ x, y, shape, px: ox + x * S, py: oy + y * S, a: 0, v: 0, t: 0, level: 0, top: Math.round(oy + y * S), was: 0 });
        }
      }
    pieces = marks.flatMap((m) => m.shape.pieces.map((piece) => ({ m, piece, y: m.y + piece.cy, along: (m.x + piece.cx) * piece.lean })));
    pieces.sort((p, q) => (Math.abs(p.y - q.y) > 1e-4 ? p.y - q.y : p.along - q.along));
    cut(new Set(unit.map((m) => m[2])));
    drawRest();
    ctx.drawImage(rest, 0, 0);
    readFade();
    stale = !!pointer;
    wake();
  }

  /* The whole screen at rest is four strokes and fills: the openings' inner walls, then the stone, then its edges. */
  function drawRest() {
    const g = rest.getContext("2d", { alpha: false })!,
      deep = SLAB * H * S;
    g.fillStyle = ground;
    g.fillRect(0, 0, rest.width, rest.height);
    const sides = new Path2D(),
      low = new Path2D(),
      stone = new Path2D(),
      edges = new Path2D();
    for (const { px, py, shape } of marks) {
      const at = (p: Point, path: Path2D, d = 0) => path.lineTo(px + p[0] * S, py + p[1] * S + d);
      shape.outline.forEach((p, i) => (i ? at(p, stone) : stone.moveTo(px + p[0] * S, py + p[1] * S)));
      stone.closePath();
      for (const { lines, walls, drops } of shape.pieces) {
        for (const [p, q] of walls) {
          sides.moveTo(px + p[0] * S, py + p[1] * S);
          at(q, sides);
          at(q, sides, deep);
          at(p, sides, deep);
          sides.closePath();
          low.moveTo(px + p[0] * S, py + p[1] * S + deep);
          at(q, low, deep);
        }
        for (const p of drops) {
          low.moveTo(px + p[0] * S, py + p[1] * S);
          at(p, low, deep);
        }
        for (const [p, q] of lines) {
          edges.moveTo(px + p[0] * S, py + p[1] * S);
          at(q, edges);
        }
      }
    }
    g.lineWidth = hair;
    g.lineJoin = g.lineCap = "round";
    g.fillStyle = ink[0].wall;
    g.fill(sides);
    g.strokeStyle = ink[0].low;
    g.stroke(low);
    g.fillStyle = ground;
    g.fill(stone);
    g.strokeStyle = ink[0].line;
    g.stroke(edges);
  }

  /* ---------- drawing what moved ---------- */
  const lift = (a: number) => a * clamp(opts.intensity) * H * S; // at intensity 1 a tile rises 1u: one lattice row

  // Stroking every lifted tile on every frame is what would cost a phone its 60fps. So each rhombus is drawn once
  // for each level it passes through, the first time it gets there, and after that it is only copied.
  function cut(turns: Set<number>) {
    stamps = new Map();
    sheets = [];
    let at = 0;
    for (const n of turns)
      for (const piece of SHAPES[n].pieces) {
        const xs = piece.solid.map((p) => p[0] * S),
          ys = piece.solid.map((p) => p[1] * S),
          pad = hair + 1;
        const l = Math.floor(Math.min(...xs)) - pad,
          t = Math.floor(Math.min(...ys)) - pad;
        const w = Math.ceil(Math.max(...xs)) + pad - l,
          h = Math.ceil(Math.max(...ys) + PLATE * H * S) + pad - t;
        stamps.set(piece, { at, l, t, w, h });
        at += w;
      }
  }
  function sheet(level: number) {
    if (sheets[level]) return sheets[level]!;
    const all = [...stamps],
      c = document.createElement("canvas"),
      g = c.getContext("2d")!;
    c.width = all.reduce((sum, [, s]) => sum + s.w, 0);
    c.height = Math.max(...all.map(([, s]) => s.h));
    g.lineWidth = hair;
    g.lineJoin = g.lineCap = "round";
    g.fillStyle = ground;
    const up = lift(level / LEVELS),
      wall = Math.min(up, PLATE * H * S),
      tone = ink[level]; // a wall grows out of the screen
    for (const [{ solid, lines, walls, drops }, s] of all) {
      g.setTransform(1, 0, 0, 1, s.at - s.l, -s.t);
      g.beginPath();
      for (const [x, y, down] of solid) g.lineTo(x * S, y * S + down * wall);
      g.fill();
      if (wall > 0.5) {
        g.beginPath();
        for (const [p, q] of walls) {
          g.moveTo(p[0] * S, p[1] * S + wall);
          g.lineTo(q[0] * S, q[1] * S + wall);
        }
        for (const [x, y] of drops) {
          g.moveTo(x * S, y * S);
          g.lineTo(x * S, y * S + wall);
        }
        g.strokeStyle = tone.low;
        g.stroke();
      }
      g.beginPath();
      for (const [p, q] of lines) {
        g.moveTo(p[0] * S, p[1] * S);
        g.lineTo(q[0] * S, q[1] * S);
      }
      g.strokeStyle = tone.line;
      g.stroke();
    }
    return (sheets[level] = c);
  }

  // Where a tile now stands, in whole pixels and levels. True if that is a different picture from the last one.
  function place(m: Mark) {
    const level = Math.round(clamp(m.a) * LEVELS),
      top = Math.round(m.py - lift(m.a)),
      changed = level !== m.level || top !== m.top;
    m.was = m.top;
    m.level = level;
    m.top = top;
    return changed;
  }

  function paint(moved: Mark[]) {
    let x0 = Infinity,
      y0 = Infinity,
      x1 = -Infinity,
      y1 = -Infinity;
    for (const m of moved) {
      const [l, t, r, b] = m.shape.box,
        up = m.py - Math.min(m.top, m.was);
      x0 = Math.min(x0, m.px + l * S);
      x1 = Math.max(x1, m.px + r * S);
      y0 = Math.min(y0, m.py + t * S - up);
      y1 = Math.max(y1, m.py + b * S);
    }
    x0 = Math.max(0, Math.floor(x0 - 3));
    y0 = Math.max(0, Math.floor(y0 - 3));
    x1 = Math.min(canvas.width, Math.ceil(x1 + 3));
    y1 = Math.min(canvas.height, Math.ceil(y1 + 3));
    if (x1 <= x0 || y1 <= y0) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x0, y0, x1 - x0, y1 - y0);
    ctx.clip();
    ctx.drawImage(rest, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
    for (const { m, piece } of pieces) {
      if (!m.level) continue;
      const s = stamps.get(piece)!;
      const x = Math.round(m.px) + s.l,
        y = m.top + s.t;
      if (x + s.w < x0 || x > x1 || y + s.h < y0 || y > y1) continue;
      ctx.drawImage(sheet(m.level), s.at, 0, s.w, s.h, x, y, s.w, s.h);
    }
    ctx.restore();
  }

  /* ---------- the loop runs only while a tile is moving ---------- */
  function aim() {
    stale = false;
    readFade();
    let x = Infinity,
      y = 0;
    const box = canvas.getBoundingClientRect(),
      k = canvas.width / (box.width || 1);
    if (pointer) {
      x = ((pointer[0] - box.left) * k - canvas.width / 2) / S;
      y = ((pointer[1] - box.top) * k) / S;
    }
    for (const m of marks) {
      const dx = x - m.x,
        dy = y - m.y;
      const viewY = m.py / k;
      const fade = fadeAt(viewY);
      m.t = fade <= 0 || Math.hypot(dx, dy) > REACH + 2.1 ? 0 : falloff(away(m.shape.outline, dx, dy) / REACH) * fade;
    }
  }

  function frame(now: number) {
    raf = 0;
    if (stale) aim();
    const dt = Math.min(0.064, Math.max(0.001, last ? (now - last) / 1000 : 1 / 60)),
      steps = Math.ceil(dt / 0.017),
      h = dt / steps;
    last = now;
    const moved: Mark[] = [];
    let moving = false;
    for (const m of marks) {
      if (m.a === m.t && !m.v) continue;
      moving = true;
      for (let i = 0; i < steps; i++) {
        m.v += (SPRING * (m.t - m.a) - DAMPING * m.v) * h;
        m.a += m.v * h;
      }
      if (Math.abs(m.t - m.a) < 0.002 && Math.abs(m.v) < 0.02) {
        m.a = m.t;
        m.v = 0;
      }
      if (place(m)) moved.push(m);
    }
    if (moved.length) paint(moved);
    if (moving) wake();
    else last = 0;
  }
  function wake() {
    if (!raf && shown && !document.hidden && listening && !latticeCovered()) raf = requestAnimationFrame(frame);
  }
  function rush() {
    cancelAnimationFrame(raf);
    raf = last = 0;
  }

  /* ---------- pointer, tab, scroll ---------- */
  const point = (x: number, y: number) => {
    clearTimeout(timer);
    pointer = [x, y];
    stale = true;
    wake();
  };
  const leave = () => {
    clearTimeout(timer);
    if (pointer) {
      pointer = null;
      stale = true;
      wake();
    }
  };
  const settle = (e: TouchEvent) => {
    if (!e.touches.length) {
      clearTimeout(timer);
      timer = setTimeout(leave, LINGER);
    }
  };
  const on: Record<string, EventListener> = {
    pointermove: ((e: PointerEvent) => {
      if (e.pointerType !== "touch") point(e.clientX, e.clientY);
    }) as EventListener,
    pointerout: ((e: PointerEvent) => {
      if (!e.relatedTarget && e.pointerType !== "touch") leave();
    }) as EventListener,
    touchstart: ((e: TouchEvent) => point(e.touches[0].clientX, e.touches[0].clientY)) as EventListener,
    touchmove: ((e: TouchEvent) => point(e.touches[0].clientX, e.touches[0].clientY)) as EventListener,
    touchend: settle as EventListener,
    touchcancel: settle as EventListener,
    blur: leave,
  };
  // Nothing listens, and nothing can move, under reduced motion or at intensity 0.
  function listen() {
    const want = !still.matches && opts.intensity > 0;
    if (want === !!listening) return;
    listening?.abort();
    listening = want ? new AbortController() : null;
    if (want) for (const [type, fn] of Object.entries(on)) addEventListener(type, fn, { passive: true, signal: listening.signal });
    else {
      rush();
      clearTimeout(timer);
      pointer = null;
      for (const m of marks) {
        m.a = m.v = m.t = 0;
        place(m);
      }
      if (W) ctx.drawImage(rest, 0, 0);
    }
  }

  const onFadeMove = () => {
    readFade();
    if (latticeCovered()) {
      rush();
      return;
    }
    stale = true;
    wake();
  };

  const life = new AbortController(),
    { signal } = life;
  still.addEventListener("change", listen, { signal });
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) {
        rush();
        pointer = null;
        stale = true;
      } else wake();
    },
    { signal },
  );
  canvas.addEventListener("contextrestored", layout, { signal });
  addEventListener("scroll", onFadeMove, { passive: true, signal });
  addEventListener("resize", onFadeMove, { passive: true, signal });
  visualViewport?.addEventListener("resize", onFadeMove, { signal });
  visualViewport?.addEventListener("scroll", onFadeMove, { signal });
  const seen = new IntersectionObserver(([e]) => {
    shown = e.isIntersecting;
    if (shown) wake();
    else rush();
  });
  const size = new ResizeObserver(layout);
  readColours();
  listen();
  size.observe(canvas);
  seen.observe(canvas);

  return {
    update(next: { intensity?: number; pattern?: string; copper?: boolean } = {}) {
      const was = opts.pattern;
      Object.assign(opts, next);
      opts.intensity = clamp01(opts.intensity);
      readColours();
      listen();
      if (opts.pattern !== was) return layout();
      if (!W) return;
      drawRest();
      ctx.drawImage(rest, 0, 0);
      readFade();
      const up = marks.filter((m) => {
        place(m);
        return m.level;
      });
      if (up.length) paint(up);
    },
    destroy() {
      rush();
      clearTimeout(timer);
      listening?.abort();
      life.abort();
      size.disconnect();
      seen.disconnect();
    },
  };
}
