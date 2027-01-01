# Jaali background in React

`JaaliBackground.tsx` is the whole thing: one component, one canvas, no packages to install.

1. Copy it to `src/components/features/JaaliBackground.tsx`.
2. In `src/pages/Index.tsx`, put it first inside the page wrapper and add `isolate` to that wrapper. Without `isolate`, the wrapper's own background covers the canvas.

```tsx
import JaaliBackground from "@/components/features/JaaliBackground";

<div className="isolate min-h-screen bg-background">
  <JaaliBackground />
  ...
</div>
```

It shows wherever a section has no background of its own. A section with one, such as the maze or the band under it, covers it.

## Props

| Prop | Default | What it does |
|---|---|---|
| `intensity` | `0.35` | 0 is a still screen. 1 lifts a tile a full lattice row, with darker lines. |
| `color` | `var(--makernik-ink-navy)` | The lines. |
| `plate` | `var(--makernik-surface-bg)` | The stone. Keep it the same as the page background. |
| `accent` | `var(--makernik-copper)` | The few tiles nearest the pointer. Pass the same value as `color` for no copper. |
| `pattern` | `"jaali"` | Also `"star"` and `"rosette"`, from the brand repo. |

Colors take any CSS color, including `var()`. The component sets them as `--hairline-stroke`, `--hairline-plate` and `--hairline-active` on the canvas.

```tsx
<JaaliBackground intensity={0.2} accent="var(--makernik-ink-navy)" />
```

## Good to know

- It is `aria-hidden`, never catches the pointer, and is hidden in print and in forced-colors mode.
- It stops when nothing is moving, when the tab is hidden and when it is off screen. With reduced motion, or at `intensity={0}`, it draws once and listens to nothing.
- Above about 0.35, lifted lines take grey body text below 4.5:1 where they cross it.
- To fill one section instead of the page, change `fixed` to `absolute`, set the height to 100%, and give the section `relative isolate`.
