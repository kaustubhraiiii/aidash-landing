# aidash Design System

**aidash** is a developer CLI + terminal UI for tracking AI coding agent usage, costs, and efficiency across **Claude Code**, **Gemini CLI**, and **OpenAI Codex** — local, read-only, no API keys required. The user is a senior engineer spending $20–200/month on AI coding who wants data, not dashboards.

**Tagline:** "Track usage, costs, and efficiency across AI coding agents."
**Core message:** You should know what your AI coding stack is costing you and whether it's working. aidash shows you, in your terminal, in seconds.

## Sources

- `uploads/Design System Brief.md` — the product + brand brief this system is built from (logo construction, exact token values, landing page structure, component specs, tone rules). No codebase, Figma, or font binaries were provided; everything here derives from that brief.

## Products

1. **aidash CLI** (`pip install aidash`) — commands: `cost`, `replay`, `score`, `rates`, `search`.
2. **aidash-ui TUI** (`npm install -g aidash-ui`) — live terminal dashboard over the same data. The TUI uses purple (`#8B5CF6`) as its interactive accent.
3. **Marketing landing page** — dark-first, green-branded. Recreated in `ui_kits/landing/`.

---

## CONTENT FUNDAMENTALS

**Audience:** a senior engineer who already spends $50+/month on AI coding agents, is slightly annoyed they lack visibility, trusts data over claims, and will read the install command before the headline.

**Voice:** plain, declarative, specific. Short sentences. Periods, not exclamation marks. Sentence case everywhere (headlines included): "Know what your AI coding stack is costing you." Second person ("your terminal", "your machine") — never "we believe" brand-speak.

**Numbers and commands are the copy.** Every cost, count, and ID is real-looking and set in JetBrains Mono: `$147.20`, `1.2M in / 340K out`, `session 9f3a-22c1`. Commands are written exactly as typed: `aidash cost --month`.

**Honest mechanics over benefits.** The brand's best sales line is a factual one: "aidash scans ~/.claude/, ~/.gemini/tmp/, and ~/.codex/ — whichever are present. Reads JSONL session files. Strictly read-only. Nothing leaves your machine."

**Banned words:** powerful, seamless, robust, unlock, transform, delightful, supercharge.
**No emoji.** Lowercase mono labels for system-ish text (`local · read-only · no API keys required`).

---

## VISUAL FOUNDATIONS

**Mood:** serious tools for builders who care about data. A well-designed CLI tool that happens to have a homepage. Not enterprise, not playful, no "delight".

- **Color:** pure black `#000000` page; near-black surface stack (`#0A0A0A → #111 → #161616`). Brand is the 4-step green ramp from the logo (`#9CE89C → #77DD77 → #5BC468 → #3FA85A`); **`brand-deep #3FA85A` is the anchor and only CTA color**. Purple `#8B5CF6` is the *terminal UI's* accent — never the web primary, allowed only for code/TUI highlighting. Status: green/yellow/red, also used for the 0–100 score scale (<50 red, 50–75 yellow, >75 green).
- **Dark-first, on-surface:** there is no light mode. Never place a light card on the dark background; elevation is expressed by stepping up the near-black surface stack + hairline borders, not shadows or lightness jumps.
- **Type:** Inter for UI (800 hero @ -0.04em, 700/600 headings, 400 body); JetBrains Mono for *all* data — costs, token counts, session IDs, terminal output, table contents, badges, nav-adjacent metadata. Tight tracking on large sizes; never loose/spaced-out headlines.
- **Backgrounds:** flat black. No gradients, no blobs, no stock photography, no illustration. The only decorative element is the ascending-bar logo motif as a large, ~5%-opacity watermark, and █-character bar charts used as *actual* data-viz.
- **Data-viz motif:** terminal-native — bars built from `█` characters, colored across the green ramp by magnitude (lightest = lowest). Tables look like terminal output: tight, mono, muted uppercase headers, alternating row shading, hairline `#222` row borders, cost column in green.
- **Borders:** 1px hairlines, `#222` default, `#333` emphasized/interactive. Borders do the work shadows would do elsewhere.
- **Shadows:** essentially none on-surface; one large soft shadow (`0 24px 64px rgba(0,0,0,0.6)`) under the TerminalWindow only, to lift it off pure black.
- **Radii:** 4px code blocks / small, 8px cards & code blocks, 12px terminal windows, pill for CTAs and badges.
- **Spacing:** strict 4px base scale (4→96). Sections breathe at 64–96px; data rows are tight (6–8px).
- **Animation:** minimal and fast — 120ms ease on hover color/opacity; no bounces, no parallax, no scroll-triggered reveals, no infinite loops.
- **Hover:** primary buttons lighten one ramp step (deep → mid); secondary/ghost surfaces step up one bg level; copy buttons fade in (opacity 0 → 1). **Press:** 1px downward nudge, no scaling.
- **Transparency/blur:** only the sticky nav (`rgba(0,0,0,0.85)` + 12px blur). Nothing else is translucent.
- **Imagery:** none. The terminal mockup *is* the imagery — rendered as styled HTML, never screenshots.
- **Layout:** poster-style hero — the data (terminal window) sits *in* the hero, beside the headline, never below it. Two-column command rows (command left, output right). Max content width 1280px. Mobile: stack columns, hero scales to 40px.

### Anti-slop rules (non-negotiable)
No purple gradients · no floating blobs · no 3-column generic icon grids · no centered-hero-with-image-below · no stock photos/illustration · no light cards on dark.

---

## ICONOGRAPHY

There is **no icon system**. aidash is terminal-native and uses *characters* where other brands use icons:

- **Unicode/ASCII as icons:** `█` for bars, `→` for flow, `✓` for assurances, `↗` for external links, `·` as separator, `$` as prompt, `#` for comments. These are typeset in JetBrains Mono and colored with tokens.
- **The only true graphic** is the logo: ascending 4-bar chart (`assets/logo-mark.svg`) and the lockup with wordmark (`assets/logo-full.svg` — "ai" deep green, "dash" light green; inline it where Inter is loaded, since the wordmark uses live text). Also used at ~5% opacity as a hero watermark.
- macOS traffic lights (red/yellow/green dots) appear only in `TerminalWindow` chrome.
- **No emoji, no icon fonts, no third-party icon sets.** If an icon seems needed, find the right unicode character instead.

---

## Index

| Path | What |
|---|---|
| `styles.css` | Global entry — `@import`s every token file. Consumers link this one file. |
| `tokens/` | `colors.css`, `typography.css`, `spacing.css`, `fonts.css` (Google Fonts: Inter + JetBrains Mono) |
| `assets/` | `logo-mark.svg`, `logo-full.svg` |
| `guidelines/` | Foundation specimen cards (colors ×5, type ×4, spacing ×2, brand ×3) |
| `components/core/` | `Button`, `Badge` |
| `components/terminal/` | `TerminalWindow`, `CostTable`, `SparklineBar`, `CommandBlock`, `ScoreMeter` |
| `ui_kits/landing/` | Full landing page recreation (`index.html` + Hero/Commands/Architecture/Scoring sections) |
| `SKILL.md` | Agent skill entry point |

**Components** (under `window.AidashDesignSystem_909875`): Button · Badge · TerminalWindow · CostTable · SparklineBar · CommandBlock · ScoreMeter. Each has a `.d.ts` props contract and a `.prompt.md` usage note.

## Caveats

- **Fonts:** no font binaries were provided; Inter + JetBrains Mono load from Google Fonts (`tokens/fonts.css`). For offline/self-hosted use, add `.woff2` files to `assets/fonts/` and swap the imports for `@font-face`.
- **Logo:** recreated as SVG from the brief's written spec (no original asset file existed). Replace `assets/logo-*.svg` with official files if they exist.
- The TUI (purple-accent terminal dashboard) has no UI kit yet — only the CLI/web identity is covered.
