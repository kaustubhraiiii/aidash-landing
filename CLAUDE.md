# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

This is a **Claude Design export bundle** — AI-generated HTML/CSS/JS prototypes for the **aidash design system**. aidash is a developer CLI + terminal UI for tracking AI coding agent costs and efficiency (Claude Code, Gemini CLI, OpenAI Codex) — local, read-only, no API keys.

Your job when implementing from these files is to **recreate the designs pixel-perfectly** in whatever target technology is appropriate (React, Vue, native, etc.). Match the visual output; do not copy the prototype's internal structure unless it happens to fit. Do not render these files in a browser or take screenshots unless asked — read the HTML and CSS source directly.

## Viewing designs

Open any `.html` file in `project/guidelines/`, `project/components/`, or `project/ui_kits/landing/index.html` directly in a browser. There is no build step — these are self-contained static files.

## Architecture

### Token → Component → UI Kit layering

```
project/styles.css          ← single entry point; @imports all token files
project/tokens/             ← colors.css, typography.css, spacing.css, fonts.css (Google Fonts)
project/assets/             ← logo-mark.svg, logo-full.svg
project/guidelines/         ← standalone HTML specimen cards for each token group
project/components/core/    ← Button, Badge (React JSX + .d.ts props contract + .prompt.md usage note)
project/components/terminal/← TerminalWindow, CostTable, SparklineBar, CommandBlock, ScoreMeter
project/ui_kits/landing/    ← Full marketing landing page (index.html + Hero/Commands/Architecture/Scoring JSX sections)
project/_ds_bundle.js       ← compiled bundle; all components registered under window.AidashDesignSystem_909875
project/_ds_manifest.json   ← machine-readable component list, token index, and preview metadata
project/_adherence.oxlintrc.json ← oxlint rules enforcing token and prop constraints
```

Each component has three co-located files: `Foo.jsx` (implementation), `Foo.d.ts` (prop types), `Foo.prompt.md` (canonical usage example with key constraints).

### Component namespace

In the bundle, all components are exposed under `window.AidashDesignSystem_909875`. When importing in production code, import from the barrel `index.js`, not from component internals — `_adherence.oxlintrc.json` enforces this with a lint warning.

## Design constraints (enforce these in all implementations)

### Color
- Page background is always `#000000` — no light mode, no light cards on dark
- Brand CTA color is `--color-brand-deep` (`#3FA85A`) only — the only loud element on a page
- Purple (`--color-accent-terminal`, `#8B5CF6`) is the **TUI accent only** — never a web primary; allowed only for terminal/code highlighting
- Elevation is expressed by stepping up the surface stack (`#000 → #0A0A0A → #111 → #161616`) plus 1px hairline borders — never shadows or lightness jumps
- No gradients, blobs, stock photos, or illustration

### Typography
- Inter for all UI text; JetBrains Mono for **every** cost figure, token count, session ID, table content, badge label, and terminal output
- Hero: Inter 800, `-0.04em` tracking; large headlines are tight, never loose
- Sentence case everywhere

### Spacing & radii
- 4px base scale (`--space-1` through `--space-24`)
- `--radius-pill` for CTAs and badges; `--radius-lg` (12px) for terminal windows; `--radius-md` (8px) for cards
- Section vertical rhythm: 64–96px; data rows: 6–8px

### Interaction
- Hover: 120ms ease on color/opacity only — no bounces, no parallax, no scroll-triggered reveals
- Primary button hover lightens one green ramp step (`brand-deep → brand-mid`); active state nudges 1px down
- No scaling transforms on press

### Copy / tone
- Voice: plain, declarative, specific. Short sentences. Periods, not exclamation marks
- Numbers and commands are the copy — set in JetBrains Mono: `$147.20`, `aidash cost --month`
- Banned words: powerful, seamless, robust, unlock, transform, delightful, supercharge
- No emoji; no icon fonts — use Unicode characters (`█ → ✓ ↗ · $ #`) in JetBrains Mono instead

### Anti-slop rules (non-negotiable)
No purple gradients · no floating blobs · no 3-column generic icon grids · no centered hero with image below · no light cards on dark · no stock photos or illustration

## Component prop contracts

| Component | Props | Variant values |
|---|---|---|
| `Button` | `variant`, `size`, `mono`, `disabled`, `onClick`, `children`, `style` | variant: `primary \| secondary \| ghost`; size: `sm \| md \| lg` |
| `Badge` | `variant`, `children`, `style` | variant: `agent \| good \| ok \| poor \| terminal` |
| `CommandBlock` | `command`, `comment`, `style` | — |
| `CostTable` / `CostTableRow` | `date`, `agent`, `input`, `output`, `cache`, `cost` | — |
| `ScoreMeter` | `score`, `label`, `size`, `style` | size: `sm \| md \| lg` |
| `SparklineBar` / `SparklineBarRow` | `label`, `value`, `display` | — |
| `TerminalWindow` | `title`, `children`, `style` | — |

Raw hex values and raw `px` literals in JSX trigger oxlint warnings — always use `var(--token-name)` instead.

## Key source of truth

`project/uploads/Design System Brief.md` is the original product + brand brief that the entire system derives from. When anything is ambiguous, that file is authoritative on intent.
