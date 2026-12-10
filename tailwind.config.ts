import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

/**
 * The site's colours are the brand's full-colour CSS variables (src/styles/makernik/colors.css and the
 * shadcn semantic variables in src/index.css that map onto them). This wraps a variable so Tailwind
 * opacity modifiers still work (border-foreground/15 -> color-mix with the variable).
 */
const cv =
  (variable: string) =>
  ({ opacityValue }: { opacityValue?: string }) =>
    opacityValue === undefined
      ? `var(${variable})`
      : `color-mix(in srgb, var(${variable}) calc(${opacityValue} * 100%), transparent)`;

/** Every brand colour token as a utility: bg-makernik-surface-raised, text-makernik-copper-text, ... */
const makernikColors = Object.fromEntries(
  [
    "ink-navy",
    "copper",
    "warm-ivory",
    "graphite",
    "copper-text",
    "copper-light",
    "copper-tint",
    "surface-bg",
    "surface-raised",
    "surface-band",
    "surface-band-strong",
    "surface-hairline",
    "surface-border-control",
    "surface-border-disabled",
    "text-primary",
    "text-secondary",
    "text-tertiary",
    "text-on-navy",
    "button-primary-fill",
    "button-primary-label",
    "button-primary-hover",
    "button-primary-pressed",
    "button-primary-disabled-fill",
    "button-primary-disabled-label",
    "button-secondary-border",
    "button-secondary-label",
    "button-secondary-hover",
    "button-secondary-pressed",
    "button-secondary-disabled-border",
    "button-secondary-disabled-label",
    "link-text",
    "link-underline",
    "link-hover-text",
    "link-hover-underline",
    "link-pressed",
    "focus-ring",
    "status-error",
    "status-success",
    "status-warning",
    "status-info",
    "maze-field",
    "maze-grid-line",
    "maze-wall",
    "maze-start-exit",
    "maze-play-ink",
    "maze-error",
    "maze-solved",
  ].map((slug) => [slug, cv(`--makernik-${slug}`)]),
);

/** Spacing scale tokens (src/styles/makernik/spacing.css): p-mk-3, gap-mk-4, ... */
const makernikSpacing = Object.fromEntries(
  [1, 2, 3, 4, 5, 6, 7].map((step) => [`mk-${step}`, `var(--makernik-space-${step})`]),
);

/** Section rhythm: 64 on mobile (space-7), 2x64 from md. Used as py-section md:py-section-lg. */
const makernikSections = {
  section: "var(--makernik-space-7)",
  "section-lg": "calc(var(--makernik-space-7) * 2)",
};

export default {
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--makernik-font-text)"],
        display: ["var(--makernik-font-display)"],
        body: ["var(--makernik-font-text)"],
        mono: ["var(--makernik-font-mono)"],
        annotation: ["var(--makernik-font-annotation)"],
      },
      // The brand type system loads weights 400 and 500 only (type-scale.json). Heavier utilities
      // resolve to 500 so the browser never fakes a bold.
      fontWeight: {
        semibold: "500",
        bold: "500",
      },
      spacing: { ...makernikSpacing, ...makernikSections },
      colors: {
        makernik: makernikColors,
        border: cv("--border"),
        input: cv("--input"),
        ring: cv("--ring"),
        background: cv("--background"),
        foreground: cv("--foreground"),
        primary: {
          DEFAULT: cv("--primary"),
          foreground: cv("--primary-foreground"),
        },
        secondary: {
          DEFAULT: cv("--secondary"),
          foreground: cv("--secondary-foreground"),
        },
        destructive: {
          DEFAULT: cv("--destructive"),
          foreground: cv("--destructive-foreground"),
        },
        muted: {
          DEFAULT: cv("--muted"),
          foreground: cv("--muted-foreground"),
        },
        accent: {
          DEFAULT: cv("--accent"),
          foreground: cv("--accent-foreground"),
        },
        popover: {
          DEFAULT: cv("--popover"),
          foreground: cv("--popover-foreground"),
        },
        card: {
          DEFAULT: cv("--card"),
          foreground: cv("--card-foreground"),
        },
        sidebar: {
          DEFAULT: cv("--sidebar-background"),
          foreground: cv("--sidebar-foreground"),
          primary: cv("--sidebar-primary"),
          "primary-foreground": cv("--sidebar-primary-foreground"),
          accent: cv("--sidebar-accent"),
          "accent-foreground": cv("--sidebar-accent-foreground"),
          border: cv("--sidebar-border"),
          ring: cv("--sidebar-ring"),
        },
      },
      // One radius everywhere (--makernik-radius, 2px). rounded-full stays for circles.
      borderRadius: {
        DEFAULT: "var(--makernik-radius)",
        sm: "var(--makernik-radius)",
        md: "var(--makernik-radius)",
        lg: "var(--makernik-radius)",
        xl: "var(--makernik-radius)",
        "2xl": "var(--makernik-radius)",
        "3xl": "var(--makernik-radius)",
      },
      // No shadows in the brand system.
      boxShadow: {
        DEFAULT: "none",
        sm: "none",
        md: "none",
        lg: "none",
        xl: "none",
        "2xl": "none",
        inner: "none",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
