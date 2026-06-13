# aidash landing page — implementation design

Date: 2026-06-12
Status: approved (pending user review of this document)

## Goal

Recreate the aidash marketing landing page (reference: `project/ui_kits/landing/`) as a production
Next.js application, pixel-faithful to the design system, with a deliberate scroll-driven motion
layer added on top (explicit user override of the prototype's static-motion rule).

## Tech stack

- **Next.js** (App Router) in `apps/landing/` inside this repo
- **Tailwind CSS v4** — CSS-first `@theme` mapping of the aidash tokens
- **shadcn/ui** — structural primitives (Button, Badge base), fully restyled to aidash contracts
- **Framer Motion** (`motion` package) — scroll-driven animation layer
- **next/font** — Geist (UI) + Geist Mono (all numeric/terminal content), replacing the Google Fonts `@import`. Chosen over the design system's Inter/JetBrains Mono to lean into the product's CLI/developer-tooling character (user decision, 2026-06-13). This is a deliberate divergence from `project/tokens/typography.css`; all other typography rules (weights, tracking, sentence case, mono-for-all-data) hold.

## Architecture

```
apps/landing/
  app/
    layout.tsx          ← fonts, metadata, black body
    page.tsx            ← composes sections in order
    globals.css         ← aidash tokens via @theme; single source of truth
  components/
    ds/                 ← design-system component ports (props match project/components/*.d.ts)
      button.tsx        ← variant: primary|secondary|ghost; size: sm|md|lg; mono
      badge.tsx         ← variant: agent|good|ok|poor|terminal
      terminal-window.tsx
      cost-table.tsx
      sparkline-bar.tsx
      command-block.tsx
      score-meter.tsx
    sections/           ← one file per reference JSX
      nav.tsx           ← sticky, blur(12px), duotone wordmark, GitHub CTA
      hero.tsx          ← gradient-clip headline, dual install CTAs, live TerminalWindow
      commands.tsx
      dashboard.tsx
      architecture.tsx
      scoring.tsx
      install.tsx       ← footer/install section
    motion/             ← shared scroll-animation primitives (Reveal, stagger configs, useScroll helpers)
  public/               ← logo-mark.svg, logo-full.svg copied from project/assets/
```

## Token layer

Port `project/tokens/{colors,typography,spacing}.css` into `globals.css` under Tailwind v4 `@theme`:
full green/purple ramps, duotone gradient, surface stack (#000 → #0A0A0A → #111 → #161616),
borders, text tiers, status/score colors, 4px spacing scale, radii (pill / 12px lg / 8px md),
`--tracking-hero: -0.04em`. **No raw hex or px literals in components** — utilities/tokens only
(mirrors `_adherence.oxlintrc.json` intent).

## Design constraints (all enforced)

- Black `#000000` page background; elevation only via surface stack + 1px hairline borders; no shadows
- Green `brand-deep` is the only loud CTA color; purple reserved for terminal/TUI accents
- Inter for UI; JetBrains Mono for every cost figure, token count, command, table cell, badge label
- Hero: Inter 800, -0.04em tracking; sentence case everywhere
- No gradients-as-background, blobs, stock photos, illustration, emoji, or icon fonts (Unicode glyphs in mono instead)
- Copy verbatim from the prototype; banned-word list respected

## Motion design (user override: scroll-heavy, not overloaded)

The 120ms/no-scroll-reveal rule from CLAUDE.md is **explicitly overridden by the user** for this
build. Replacement motion principles:

- **Scroll-driven, restrained**: each section gets one clear scroll moment; no competing animations
- Hero: staggered fade-up on load; terminal command "types in", cost rows cascade, sparkline bars grow
- Sections: viewport-entry reveals (opacity + small y translate, ~0.5–0.7s custom ease, `once: true`)
- Data moments animate on entry: sparkline bars scale from 0, ScoreMeter fills, CostTable rows stagger
- Architecture section: pipeline nodes/arrows reveal sequentially on scroll
- Optional subtle `useScroll` progress effects (e.g., hero watermark drift) — opacity/transform only
- Still banned: bounces/springs that overshoot, parallax soup, scale-on-press, scroll-jacking, pinned sections
- Hover/press micro-states remain fast CSS (color/opacity, ~120ms); active press nudges 1px down
- `prefers-reduced-motion` respected: all scroll animation collapses to static

## Verification

- Side-by-side at 1440px against `project/ui_kits/landing/index.html` (headless browser screenshots)
- Responsive check at the 900px breakpoint (nav links hide, grids collapse to 1 column)
- Lint pass for raw hex/px in components
- Build (`next build`) succeeds; page is statically renderable

## Build process

- Plan executed via superpowers writing-plans → executing-plans (subagent-driven where tasks are independent)
- Design polish/review passes guided by `impeccable`, `emil-design-eng`, and `design-taste-frontend` skills
- Final `design-review`-style QA pass against the prototype before completion

## Out of scope

- Light/white theme (confirmed typo)
- Additional pages, CMS, analytics, deployment config
