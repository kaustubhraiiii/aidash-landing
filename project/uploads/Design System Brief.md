PRODUCT BRIEF: aidash landing page \+ design system

  aidash is a CLI \+ terminal UI for developers who use AI coding agents (Claude Code,  
  Gemini CLI, OpenAI Codex) professionally. It tracks spend, efficiency scores, and  
  session history — locally, with no API keys. The user is a senior engineer who runs  
  $20–200/month in AI coding costs and wants data, not dashboards.

  Tagline: "Track usage, costs, and efficiency across AI coding agents."  
  Core message: You should know what your AI coding stack is costing you and whether  
  it's working. aidash shows you, in your terminal, in seconds.

  \---

  BRAND IDENTITY (extract from the actual codebase)

  Logo: Ascending bar chart (4 bars, shortest to tallest, left to right) \+ wordmark  
  "aidash" where "ai" is in deep green and "dash" is in lighter green.

  Primary green palette (from the logo SVG):  
    \- Bar 1 (lightest): \#9CE89C  
    \- Bar 2: \#77DD77  
    \- Bar 3: \#5BC468  
    \- Bar 4 (deepest): \#3FA85A  ← brand anchor, use as primary CTA color  
    \- Wordmark "ai": \#3FA85A  
    \- Wordmark "dash": \#77DD77

  Note: The terminal UI uses purple (\#8B5CF6) as its interactive accent — but for  
  the web landing page, green is the primary brand color. Do NOT make this a purple  
  product. Purple can appear as a secondary accent only (e.g., for code/terminal  
  highlighting).

  Background: \#000000 — this is a dark-mode-first developer product. The landing  
  page should be dark-first, not a dark toggle. White backgrounds feel wrong here.

  Typography:  
    \- Primary: Inter (or a sharp grotesque — NOT Geist, NOT Plus Jakarta Sans)  
    \- Monospace: JetBrains Mono or Berkeley Mono — used for terminal output, code  
      snippets, cost numbers, session IDs  
    \- Weight hierarchy: 800 for the hero headline, 600 for section headers, 400 body  
    \- Letter-spacing: \-0.03em to \-0.05em on large headlines (tight, not loose)

  \---

  AESTHETIC DIRECTION

  Mood: Serious tools for builders who care about data. Not a startup landing page  
  that's trying to "delight" you. Not enterprise. Not playful. Think: a well-designed  
  CLI tool that happens to have a homepage.

  Visual language:  
    \- The ascending bar chart motif from the logo should appear as a decorative  
      element in the hero — think subtle, large-scale, rendered in the green palette  
    \- Use monospace typography for all numbers, costs, and terminal output  
    \- Tables and data grids should look like they belong in the terminal — tight,  
      precise, with the right column widths  
    \- Sparklines and bar charts as decorative data-viz — not just UI chrome but  
      actual signals that this product does data

  Anti-slop rules (non-negotiable):  
    \- No purple gradients as a primary aesthetic  
    \- No floating blob shapes / geometric decorations  
    \- No 3-column icon grids with generic icons ("Fast", "Secure", "Reliable" etc.)  
    \- No centered hero with a big image below — data goes in the hero itself  
    \- No stock photography or illustration  
    \- No "light mode card on dark background" pattern — stay on-surface

  The hero should feel like a poster, not a document. First viewport \= complete  
  argument. Someone should understand what this is and why it matters in 3 seconds.

  \---

  DESIGN SYSTEM TOKENS (generate these in the output)

  Colors:  
    \--color-brand-deep: \#3FA85A  
    \--color-brand-mid: \#5BC468  
    \--color-brand-light: \#77DD77  
    \--color-brand-faint: \#9CE89C  
    \--color-bg-base: \#000000  
    \--color-bg-surface: \#0A0A0A  
    \--color-bg-elevated: \#111111  
    \--color-bg-card: \#161616  
    \--color-border: \#222222  
    \--color-border-strong: \#333333  
    \--color-text-primary: \#FFFFFF  
    \--color-text-secondary: \#9CA3AF  
    \--color-text-muted: \#6B7280  
    \--color-accent-terminal: \#8B5CF6   (purple — terminal UI only, use sparingly)  
    \--color-success: \#10B981  
    \--color-error: \#EF4444  
    \--color-warning: \#F59E0B

  Typography scale:  
    \--text-hero: 72px / Inter 800 / \-0.04em  
    \--text-h1: 48px / Inter 700 / \-0.03em  
    \--text-h2: 32px / Inter 600 / \-0.02em  
    \--text-h3: 20px / Inter 600 / \-0.01em  
    \--text-body: 16px / Inter 400 / 0  
    \--text-small: 14px / Inter 400 / 0  
    \--text-mono: 14px / JetBrains Mono 400 / 0  (for costs, counts, session IDs)  
    \--text-mono-lg: 20px / JetBrains Mono 500 / 0

  Spacing (4px base):  
    \--space-1: 4px  
    \--space-2: 8px  
    \--space-3: 12px  
    \--space-4: 16px  
    \--space-6: 24px  
    \--space-8: 32px  
    \--space-12: 48px  
    \--space-16: 64px  
    \--space-24: 96px

  Border radius:  
    \--radius-sm: 4px  
    \--radius-md: 8px  
    \--radius-lg: 12px  
    \--radius-pill: 9999px

  \---

  LANDING PAGE STRUCTURE

  Section 1: HERO (above the fold, full-viewport)  
    \- Headline: "Know what your AI coding stack is costing you."  
    \- Sub: "Track usage, costs, and efficiency across Claude Code, Gemini CLI,  
      and OpenAI Codex. No API keys. No config. Just your terminal."  
    \- CTA: \[pip install aidash\] — monospace, pill-shaped button in brand green  
    \- Secondary CTA: \[npm install \-g aidash-ui\] — outlined, muted  
    \- Hero visual: A real terminal mockup showing the cost view — dark background,  
      table of costs by agent, sparkline bar chart in green. NOT a screenshot —  
      render it as styled HTML that looks like a terminal window (black bg, monospace,  
      green bars from █ characters, gray table borders)  
    \- The ascending bar chart icon (large, semi-transparent, as a background motif  
      behind the hero, subtle — like a watermark in the green palette)

  Section 2: COMMANDS (what can it actually do)  
    \- Not a grid of icon cards — use a two-column layout: command on left (monospace,  
      dark code block), description \+ example output on right  
    \- Show 5 commands: cost, replay, score, rates, search  
    \- Each command shows the actual CLI syntax AND a glimpse of the output

  Section 3: DATA ARCHITECTURE (how it works — for skeptical engineers)  
    \- Three steps: Detect → Parse → Analyze  
    \- "aidash scans \~/.claude/, \~/.gemini/tmp/, and \~/.codex/ — whichever are present.  
      Reads JSONL session files. Computes costs against live model pricing. Strictly  
      read-only. Nothing leaves your machine."  
    \- Use a simple flow diagram: folder icons → normalization box → analysis output  
    \- Emphasize: no network calls, no auth, no tracking

  Section 4: SCORING METHODOLOGY (show the math — this differentiates aidash)  
    \- The 0–100 efficiency score deserves its own section  
    \- Show the four metrics as a horizontal bar breakdown:  
        Prompt-to-completion ratio  30%  
        Tool call efficiency        25%  
        Token density               25%  
        Session focus               20%  
    \- One sentence per metric explaining what bad looks like vs good  
    \- Example: a score of 72/100 rendered in the green/yellow scale

  Section 5: INSTALL (simple, final CTA)  
    \- Two code blocks: pip install aidash and npm install \-g aidash-ui  
    \- One-liner explanation of what each does  
    \- GitHub link as the only external link

  \---

  COMPONENTS TO GENERATE

  1\. TerminalWindow — a styled div that looks like a macOS terminal: dark bg,  
     traffic light dots (red/yellow/green), window title "aidash — cost",  
     content rendered in JetBrains Mono

  2\. CostTable — monospace table with columns: Date, Agent, Input, Output, Cache,  
     Cost. Alternating row shading. Column headers in muted text. Cost column in  
     brand green. Borders in \--color-border.

  3\. SparklineBar — a horizontal bar using █ characters at varying fills, labeled  
     with dates and costs. Bars in the brand green gradient (lightest \= lowest cost,  
     deepest \= highest).

  4\. CommandBlock — dark code block with the CLI command in brand green, arguments  
     in white, flags in muted. Copy button on hover.

  5\. ScoreMeter — a 0–100 number in large monospace, with a thin horizontal progress  
     bar below it. Color: red below 50, yellow 50–75, green above 75\.

  6\. Badge — pill-shaped label for agent names (Claude Code, Gemini CLI, Codex) and  
     ratings (good/ok/poor). Sizing: small (12px mono).

  \---

  TONE NOTES

  Write all copy to a senior engineer who:  
    \- Is already spending $50+/month on AI coding agents  
    \- Is slightly annoyed they don't have visibility into it  
    \- Trusts data over claims  
    \- Will immediately look at the install command before reading the headline

  Do NOT write: "powerful", "seamless", "robust", "unlock", "transform", "delightful"  
  DO write: specific numbers, actual commands, honest descriptions of what runs locally

  \---

  DELIVERABLE

  Produce a single self-contained HTML file with:  
    \- All CSS inlined as :root custom properties  
    \- Full landing page with all 5 sections  
    \- TerminalWindow component in the hero with a realistic cost table mockup  
    \- Responsive (mobile: stack columns, hero headline scales to 40px)  
    \- No external JS dependencies (pure HTML/CSS \+ minimal vanilla JS for copy button)  
    \- The ascending bar chart icon recreated in SVG, used as hero background motif  
    \- Google Fonts import for Inter \+ JetBrains Mono

  \---  
  What this prompt encodes and why:  
    
  \- Green-first — the logo is green but the terminal theme drifted to purple; this anchors the web brand to the actual logo identity  
  \- Terminal mockup in hero — aidash is a terminal tool; showing the real output (cost table, sparklines) is more credible than any illustration  
  \- Scoring section — the 0–100 efficiency score is genuinely differentiating; no competitor does this quantitatively  
  \- Anti-slop rules — prevents the AI from generating a generic SaaS landing page that looks like every other developer tool  
  \- Monospace for numbers — every cost figure, token count, and session ID should be in JetBrains Mono; it signals data precision  
  \- Data architecture section — engineers need to trust the tool before they install it; explaining "read-only, nothing leaves your machine" is a conversion blocker if omitted

  Paste this into Claude design as-is. The only thing you might want to adjust before pasting: whether you want the HTML output or a Figma-style component spec — right now it asks  
  for a self-contained HTML file, which is what Claude design produces best.  
