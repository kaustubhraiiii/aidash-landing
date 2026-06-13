# aidash Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recreate the aidash landing page (`project/ui_kits/landing/`) as a production Next.js app in `apps/landing/`, pixel-faithful to the design system, with a restrained scroll-driven motion layer (user-approved override of the static-motion rule in CLAUDE.md).

**Architecture:** Tailwind v4 CSS-first `@theme` carries every aidash token; `components/ds/` ports the 7 design-system components to typed React + Tailwind; `components/sections/` ports the 7 page sections from the reference JSX; `components/motion/` holds shared Framer Motion reveal primitives used by every section.

**Tech Stack:** Next.js 15 (App Router), React 19, Tailwind CSS v4, shadcn/ui conventions (cva + cn), `motion` (Framer Motion), `next/font` (Geist + Geist Mono — CLI-vibe replacement for the design system's Inter/JetBrains Mono, user decision 2026-06-13), Vitest + Testing Library for ds-component contract tests.

**Source of truth:** The reference implementations live in this repo. Every section task names its exact reference file — the engineer MUST read it before implementing; copy text, data arrays, and layout values from it verbatim. Spec: `docs/superpowers/specs/2026-06-12-aidash-landing-page-design.md`.

| Reference | Path |
|---|---|
| Page shell + nav/hero | `project/ui_kits/landing/index.html`, `project/ui_kits/landing/Hero.jsx` |
| Commands section | `project/ui_kits/landing/Commands.jsx` |
| Dashboard ("Two surfaces") | `project/ui_kits/landing/Dashboard.jsx` |
| Architecture section | `project/ui_kits/landing/Architecture.jsx` |
| Scoring + Install/footer | `project/ui_kits/landing/Scoring.jsx` |
| Tokens | `project/tokens/colors.css`, `typography.css`, `spacing.css` |
| Component contracts | `project/components/core/*.{jsx,d.ts}`, `project/components/terminal/*.{jsx,d.ts}` |

---

### Task 1: Repo + app scaffold

**Files:**
- Create: `apps/landing/` (via create-next-app), `.gitignore` (root)

- [ ] **Step 1: Initialize git at repo root** (this folder is not yet a git repo)

```bash
cd /Users/kaustubhraii/Downloads/aidash-design-system
git init && printf 'node_modules/\n.next/\nout/\n' > .gitignore
git add -A && git commit -m "chore: initial commit of design bundle"
```

- [ ] **Step 2: Scaffold Next.js app**

```bash
mkdir -p apps
npx create-next-app@latest apps/landing --ts --tailwind --eslint --app --src-dir=false --import-alias "@/*" --use-npm --no-turbopack
```

Expected: Next.js 15 + Tailwind v4 scaffold in `apps/landing/`.

- [ ] **Step 3: Install dependencies**

```bash
cd apps/landing
npm i motion class-variance-authority clsx tailwind-merge
npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 4: Copy logo assets**

```bash
cp ../../project/assets/logo-mark.svg ../../project/assets/logo-full.svg public/
```

- [ ] **Step 5: Verify dev server boots**

Run: `npm run dev` → open http://localhost:3000, expect default Next page. Stop server.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "chore: scaffold Next.js landing app with deps"
```

---

### Task 2: Token layer (globals.css) + fonts + layout

**Files:**
- Modify: `apps/landing/app/globals.css` (replace entirely)
- Modify: `apps/landing/app/layout.tsx` (replace entirely)
- Create: `apps/landing/lib/utils.ts`

- [ ] **Step 1: Write `lib/utils.ts`**

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 2: Replace `app/globals.css`** — full aidash token set under Tailwind v4 `@theme`. Values are copied verbatim from `project/tokens/*.css`; do not invent values.

```css
@import "tailwindcss";

@theme {
  /* fonts (variables set by next/font in layout.tsx) — Geist + Geist Mono for CLI vibe */
  --font-sans: var(--font-geist), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SF Mono", Menlo, Consolas, monospace;

  /* brand green ramp */
  --color-brand-faint: #9CE89C;
  --color-brand-light: #77DD77;
  --color-brand-mid: #5BC468;
  --color-brand-deep: #3FA85A;

  /* brand purple ramp */
  --color-purple-faint: #C4B5FD;
  --color-purple-light: #A78BFA;
  --color-purple-mid: #8B5CF6;
  --color-purple-deep: #7C3AED;

  /* surfaces */
  --color-bg-base: #000000;
  --color-bg-surface: #0A0A0A;
  --color-bg-elevated: #111111;
  --color-bg-card: #161616;

  /* borders */
  --color-border: #222222;
  --color-border-strong: #333333;

  /* text */
  --color-text-primary: #FFFFFF;
  --color-text-secondary: #9CA3AF;
  --color-text-muted: #6B7280;

  /* accents & status */
  --color-accent-terminal: #8B5CF6;
  --color-success: #10B981;
  --color-error: #EF4444;
  --color-warning: #F59E0B;
  --color-cost: #E8A33D;

  /* spacing — 4px base (extends Tailwind scale where names collide they match anyway) */
  --spacing: 4px;

  /* radii */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-pill: 9999px;

  /* tracking */
  --tracking-hero: -0.04em;
  --tracking-h1: -0.03em;
  --tracking-h2: -0.02em;
  --tracking-h3: -0.01em;
}

:root {
  /* non-utility tokens kept as raw vars */
  --gradient-brand: linear-gradient(118deg, #3FA85A 0%, #5BC468 32%, #8B5CF6 74%, #7C3AED 100%);
  --gradient-brand-soft: linear-gradient(118deg, rgba(63,168,90,0.16) 0%, rgba(139,92,246,0.16) 100%);
}

html { scroll-behavior: smooth; }

body {
  background: var(--color-bg-base);
  color: var(--color-text-primary);
  font-family: var(--font-sans);
}

::selection { background: rgba(63, 168, 90, 0.35); }

/* gradient-clipped text (hero + section headline accents) */
.text-gradient-brand {
  background: var(--gradient-brand);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

- [ ] **Step 3: Replace `app/layout.tsx`** — `next/font` for Inter + JetBrains Mono, metadata from reference `<title>`:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "aidash — Track usage, costs, and efficiency across AI coding agents",
  description:
    "Track usage, costs, and efficiency across Claude Code, Gemini CLI, and OpenAI Codex. No API keys. No config. Just your terminal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

> **Note on weights:** Geist ships a true 800, so the hero stays Inter-equivalent at `font-weight: 800` with `tracking-hero` (-0.04em). No retuning needed; if the 800 reads slightly wider than the reference, the QA pass (Task 11) is the place to nudge hero tracking by -0.005em, not here.

- [ ] **Step 4: Verify** — `npm run dev`, page renders black background, no font flash errors in console.

- [ ] **Step 5: Commit** — `git add -A && git commit -m "feat: aidash token layer, fonts, root layout"`

---

### Task 3: Test harness + ds Button & Badge

**Files:**
- Create: `apps/landing/vitest.config.ts`, `apps/landing/vitest.setup.ts`
- Create: `apps/landing/components/ds/button.tsx`, `apps/landing/components/ds/badge.tsx`
- Test: `apps/landing/components/ds/__tests__/button.test.tsx`, `badge.test.tsx`

- [ ] **Step 1: Vitest config**

`vitest.config.ts`:
```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", setupFiles: "./vitest.setup.ts" },
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
});
```

`vitest.setup.ts`:
```ts
import "@testing-library/jest-dom/vitest";
```

Add to `package.json` scripts: `"test": "vitest run"`.

- [ ] **Step 2: Write failing tests** (contract from `project/components/core/Button.d.ts` / `Badge.d.ts`)

`components/ds/__tests__/button.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { Button } from "../button";

test("renders primary pill button with mono font class", () => {
  render(<Button mono size="lg">pip install aidash</Button>);
  const btn = screen.getByRole("button", { name: "pip install aidash" });
  expect(btn.className).toContain("rounded-full");
  expect(btn.className).toContain("font-mono");
});

test("secondary variant has border, transparent bg", () => {
  render(<Button variant="secondary">GitHub ↗</Button>);
  const btn = screen.getByRole("button");
  expect(btn.className).toContain("border-border-strong");
});

test("disabled button is disabled", () => {
  render(<Button disabled>x</Button>);
  expect(screen.getByRole("button")).toBeDisabled();
});
```

`components/ds/__tests__/badge.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { Badge } from "../badge";

test("agent badge renders mono pill", () => {
  render(<Badge>claude_code</Badge>);
  const el = screen.getByText("claude_code");
  expect(el.className).toContain("font-mono");
  expect(el.className).toContain("rounded-full");
});
```

- [ ] **Step 3: Run tests, verify they fail** — `npm test` → FAIL (modules not found).

- [ ] **Step 4: Implement `components/ds/button.tsx`** (port of `project/components/core/Button.jsx`; hover = one ramp step lighter, active = 1px down, 120ms ease):

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap box-border cursor-pointer transition-colors duration-120 ease-out active:translate-y-px disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-y-0",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-deep text-[#04130A] font-semibold border border-transparent hover:bg-brand-mid",
        secondary:
          "bg-transparent text-text-secondary font-medium border border-border-strong hover:bg-bg-elevated",
        ghost:
          "bg-transparent text-text-secondary font-medium border border-transparent hover:bg-bg-surface hover:text-text-primary",
      },
      size: {
        sm: "h-8 px-3.5 text-[13px]",
        md: "h-11 px-5.5 text-sm",
        lg: "h-13 px-7 text-base",
      },
      mono: { true: "font-mono", false: "font-sans" },
    },
    defaultVariants: { variant: "primary", size: "md", mono: false },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, mono, ...props }: ButtonProps) {
  return (
    <button type="button" className={cn(buttonVariants({ variant, size, mono }), className)} {...props} />
  );
}
```

Note: `text-[#04130A]` is the one intentional literal — it is the on-green label color from the reference Button and has no token. Add a CSS comment is impossible in JSX className; leave as is.

- [ ] **Step 5: Implement `components/ds/badge.tsx`** (port of `project/components/core/Badge.jsx`):

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] font-mono text-xs leading-4 whitespace-nowrap border",
  {
    variants: {
      variant: {
        agent: "text-text-secondary bg-bg-elevated border-border-strong",
        good: "text-brand-light bg-brand-deep/12 border-brand-deep/35",
        ok: "text-warning bg-warning/10 border-warning/30",
        poor: "text-error bg-error/10 border-error/30",
        terminal: "text-accent-terminal bg-accent-terminal/10 border-accent-terminal/30",
      },
    },
    defaultVariants: { variant: "agent" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
```

- [ ] **Step 6: Run tests, verify pass** — `npm test` → PASS.

- [ ] **Step 7: Commit** — `git commit -am "feat: ds Button and Badge with contract tests"`

---

### Task 4: ds terminal components

**Files:**
- Create: `apps/landing/components/ds/terminal-window.tsx`, `cost-table.tsx`, `sparkline-bar.tsx`, `command-block.tsx`, `score-meter.tsx`
- Reference (READ EACH before porting): `project/components/terminal/TerminalWindow.jsx`, `CostTable.jsx`, `SparklineBar.jsx`, `CommandBlock.jsx`, `ScoreMeter.jsx` (+ matching `.d.ts` and `.prompt.md`)

Port each reference component 1:1 to TypeScript + Tailwind utilities. Prop contracts (from CLAUDE.md / `.d.ts`, must match exactly):

- `TerminalWindow`: `{ title?: string; children; className? }` — `rounded-lg` (12px) window, `bg-bg-surface`, hairline border, title bar with three dot glyphs, mono body.
- `CostTable`: `{ rows: { date; agent; input; output; cache; cost }[] }` — mono table, headers `text-text-primary`, cost cells `text-brand-light`, hairline row borders.
- `SparklineBar`: `{ rows: { label; value; display }[]; maxChars?: number }` — `█`.repeat() bars colored by green ramp fraction (see the trend-bar logic in `project/ui_kits/landing/Dashboard.jsx` for the ramp-pick pattern).
- `CommandBlock`: `{ command: string; comment?: string }` — `$ ` prefix (non-selectable, `select-none`), command in mono with `aidash` in `text-brand-light`, comment in `text-text-muted` prefixed `# `.
- `ScoreMeter`: `{ score: number; label?: string; size?: "sm"|"md"|"lg" }` — 0–100 meter; color from score thresholds: `<50 text-error`, `50–75 text-warning`, `>75 text-brand-deep`. Expose the fill fraction as an inline `style={{ width: \`${score}%\` }}` (dynamic values may use inline style; static values must be tokens).

Rules for all five: no raw hex; no raw px except where the reference uses a value with no token (12px/12.5px/13px font sizes are allowed as `text-[12.5px]` arbitrary values since the type scale has no token for them); all data text `font-mono`.

- [ ] **Step 1: Read all five reference component sources** (`cat project/components/terminal/*.jsx`).
- [ ] **Step 2: Implement `terminal-window.tsx`** matching reference structure.
- [ ] **Step 3: Implement `cost-table.tsx`**.
- [ ] **Step 4: Implement `sparkline-bar.tsx`**.
- [ ] **Step 5: Implement `command-block.tsx`**.
- [ ] **Step 6: Implement `score-meter.tsx`**.
- [ ] **Step 7: Smoke test** — temporarily render all five on `app/page.tsx` with the Hero's sample data (rows/spark arrays from `project/ui_kits/landing/Hero.jsx`), run `npm run dev`, visually compare against `project/ui_kits/landing/index.html` opened in a browser. Fix discrepancies.
- [ ] **Step 8: Commit** — `git commit -am "feat: ds terminal components (TerminalWindow, CostTable, SparklineBar, CommandBlock, ScoreMeter)"`

---

### Task 5: Motion primitives

**Files:**
- Create: `apps/landing/components/motion/reveal.tsx`

Motion rules (spec): viewport-entry reveals, opacity + small y translate, 0.5–0.7s custom ease, `once: true`, stagger support; no overshoot springs, no parallax soup, no pinning; `prefers-reduced-motion` collapses to static (motion's `useReducedMotion`).

- [ ] **Step 1: Implement `components/motion/reveal.tsx`**

```tsx
"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={props.className as string}>{children}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers Reveal-like children. */
export function RevealGroup({
  children,
  stagger = 0.08,
  ...props
}: HTMLMotionProps<"div"> & { stagger?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={props.className as string}>{children}</div>;
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: stagger }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export const revealItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};
```

- [ ] **Step 2: Verify it compiles** — `npx tsc --noEmit`.
- [ ] **Step 3: Commit** — `git commit -am "feat: scroll reveal motion primitives"`

---

### Task 6: Nav + Hero section

**Files:**
- Create: `apps/landing/components/sections/nav.tsx`, `apps/landing/components/sections/hero.tsx`
- Modify: `apps/landing/app/page.tsx`
- Reference: `project/ui_kits/landing/Hero.jsx` (READ IT; copy all copy/data verbatim)

- [ ] **Step 1: Implement `nav.tsx`** — sticky top, `bg-black/85 backdrop-blur-[12px] z-10`, hairline bottom border, logo-mark.svg (22px) + wordmark (`ai` in `text-brand-deep`, `dash` in `text-purple-light`, Inter 800, -0.03em), nav links (Commands/#commands, Surfaces/#surfaces, How it works/#architecture, Scoring/#scoring) hidden below 900px (`max-[900px]:hidden`), `<Button size="sm" variant="secondary" mono>GitHub ↗</Button>` right-aligned.
- [ ] **Step 2: Implement `hero.tsx`** — two-column grid `grid-cols-[minmax(380px,1.05fr)_minmax(420px,1fr)]` collapsing to one column below 900px; max-w-[1280px]; watermark logo-mark absolute bottom-right 560px at opacity-5; H1 `clamp(40px,5vw,72px)` Inter 800 tracking-hero with "costing you." in `.text-gradient-brand`; body copy and the two install Buttons verbatim from reference; mono footnote line; right column = `TerminalWindow title="aidash — cost"` with the `$ aidash cost --week` prompt line, `CostTable` (5 rows from reference), `SparklineBar` (5 rows from reference).
  Motion: hero content in a `RevealGroup` (load-time stagger: headline → copy → CTAs → terminal); terminal command line types in via a small client component (characters appear over ~0.8s using `motion` `animate` on a string index); sparkline bars scale-x from 0 with stagger.
- [ ] **Step 3: Compose `app/page.tsx`**:

```tsx
import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
    </>
  );
}
```

- [ ] **Step 4: Visual check** — dev server vs reference `index.html` at 1440px and at <900px (nav links hide, grid stacks).
- [ ] **Step 5: Commit** — `git commit -am "feat: nav and hero sections"`

---

### Task 7: Commands section

**Files:**
- Create: `apps/landing/components/sections/commands.tsx`
- Reference: `project/ui_kits/landing/Commands.jsx` (copy all five rows' commands, comments, titles, descriptions, and output-glimpse content verbatim — including `█` bars, colors, and the Badge in the search row)

- [ ] **Step 1: Implement** — `<section id="commands">`, H2 "Five commands.", intro line; a local `Row` component (grid `minmax(300px,5fr) minmax(300px,6fr)`, hairline bottom border) used five times: cost, replay, score, rates, search. Output panels are `bg-bg-surface` `rounded-md` bordered boxes with mono 13px content. The score row embeds `<ScoreMeter score={52} label="session e511961b" size="sm" />`.
  Motion: each `Row` wrapped in `Reveal` (one per row, no inner stagger — one scroll moment per row).
- [ ] **Step 2: Add to `page.tsx`** after Hero.
- [ ] **Step 3: Visual check** vs reference.
- [ ] **Step 4: Commit** — `git commit -am "feat: commands section"`

---

### Task 8: Dashboard section ("Two surfaces. One dataset.")

**Files:**
- Create: `apps/landing/components/sections/dashboard.tsx`
- Reference: `project/ui_kits/landing/Dashboard.jsx` (largest section — copy `cliRows`, `heat`, `trend`, `cmpHead`, `cmpRows` data arrays and all table styling verbatim)

- [ ] **Step 1: Implement** — `<section id="surfaces">` on `bg-bg-surface` with top hairline; H2 with gradient-clipped "One dataset."; grid `1.15fr 1fr`: left = `TerminalWindow "aidash — cost"` with the 8-row CLI cost table (cost cells `text-cost`, footer totals row), right = `TerminalWindow "aidash-ui — cost"` with the purple 7-day spending heat bars (dynamic rgba gradient by fraction — inline style allowed for computed values) and the `█`-bar score trend using the purple ramp pick; below, full-width `TerminalWindow "aidash-ui — rates --compare"` with the 3-row compare table.
  Motion: each TerminalWindow in a `Reveal`; heat bars and trend bars animate `scaleX` from 0 (origin-left) with stagger on viewport entry.
- [ ] **Step 2: Add to `page.tsx`**, visual check (this section is dense — compare carefully at 1440px).
- [ ] **Step 3: Commit** — `git commit -am "feat: two-surfaces dashboard section"`

---

### Task 9: Architecture section

**Files:**
- Create: `apps/landing/components/sections/architecture.tsx`
- Reference: `project/ui_kits/landing/Architecture.jsx`

- [ ] **Step 1: Implement** — `<section id="architecture">` on `bg-bg-surface`; H2 "Read-only. Local. Verifiable." + intro; three `Step` cards (01 · DETECT / 02 · PARSE / 03 · ANALYZE) with mono content blocks, separated by mono `→` arrows (hidden <900px, cards stack); trailing `✓` trust line (no network calls / no auth / no tracking).
  Motion: the signature scroll moment — cards and arrows reveal **sequentially** (card 01 → arrow → card 02 → arrow → card 03, `RevealGroup` with `stagger={0.18}`).
- [ ] **Step 2: Add to `page.tsx`**, visual check.
- [ ] **Step 3: Commit** — `git commit -am "feat: architecture pipeline section"`

---

### Task 10: Scoring + Install/footer sections

**Files:**
- Create: `apps/landing/components/sections/scoring.tsx`, `apps/landing/components/sections/install.tsx`
- Reference: `project/ui_kits/landing/Scoring.jsx` (contains BOTH `LandingScoring` and `LandingInstall`)

- [ ] **Step 1: Implement `scoring.tsx`** — `<section id="scoring">`; left: H2 "The score shows its math.", copy, `<ScoreMeter score={52} size="lg" label="session e511961b · room for improvement" />`; right: the four weighted metrics (30/25/25/20) each with name, weight in mono green, 4px-high pill progress bar (`width: (weight/30)*100%`), description — all copy verbatim.
  Motion: metric weight bars animate `scaleX` 0→1 (origin-left, staggered) on entry; ScoreMeter fills from 0 to 52 on entry.
- [ ] **Step 2: Implement `install.tsx`** — centered max-w-[880px]; H2 "Install in one line."; two `CommandBlock`s (`pip install aidash`, `npm install -g aidash-ui`) with their captions; GitHub link in mono with bottom hairline; footer bar with 16px logo-mark and "aidash — local, read-only, no API keys. MIT license."
  Motion: single `Reveal` for the whole section.
- [ ] **Step 3: Final `page.tsx`** order: Nav, Hero, Commands, Dashboard, Architecture, Scoring, Install.
- [ ] **Step 4: Visual check, then commit** — `git commit -am "feat: scoring and install sections; page complete"`

---

### Task 11: QA + polish pass

**Files:** any of the above (fixes only)

- [ ] **Step 1: Build** — `npm run build` → must succeed with no type errors.
- [ ] **Step 2: Run tests** — `npm test` → PASS.
- [ ] **Step 3: Pixel comparison** — open reference `project/ui_kits/landing/index.html` and http://localhost:3000 side by side at 1440px (use gstack `/browse` or manual). Reconcile: type sizes/tracking, surface stack steps, hairlines, gradient stops, table alignment, `█` bar rendering.
- [ ] **Step 4: Responsive check** at 899px and 390px — nav links hidden, all grids single-column, arch arrows hidden, no horizontal scroll.
- [ ] **Step 5: Motion review** — run the impeccable / emil-design-eng skill lens over the page: every section has exactly one scroll moment, nothing overshoots, reveals feel ~0.6s, reduced-motion shows a fully static page (toggle via OS setting or devtools emulation).
- [ ] **Step 6: Token audit** — `grep -rn '#[0-9A-Fa-f]\{3,6\}' apps/landing/components/` → only the documented `#04130A` button-label literal may appear.
- [ ] **Step 7: Design-system constraint audit** — no shadows, sentence case, no banned words in any copy, purple only inside terminal/TUI contexts, green is the only loud CTA color.
- [ ] **Step 8: Final commit** — `git commit -am "polish: QA pass — pixel fidelity, responsive, motion, token audit"`

---

## Self-review notes

- Spec coverage: tokens (T2), ds components (T3–4), motion layer (T5 + per-section steps), all 7 sections (T6–10), verification (T11). ✓
- Reduced-motion requirement handled in T5 and verified in T11 step 5. ✓
- Known judgment calls: 12–13px mono sizes use Tailwind arbitrary values (no token exists); `#04130A` on-green label color is the single sanctioned hex literal; both documented inline.
