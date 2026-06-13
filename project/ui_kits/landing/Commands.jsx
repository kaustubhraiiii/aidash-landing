// aidash landing — Section 2: Commands. Two-column rows: command left, output glimpse right.
function LandingCommands() {
  const { CommandBlock, Badge, ScoreMeter, SparklineBar } = window.AidashDesignSystem_909875;
  const mono = { fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.7 };

  const Row = ({ command, comment, title, desc, children }) => (
    <div className="cmd-row" style={{
      display: 'grid', gridTemplateColumns: 'minmax(300px, 5fr) minmax(300px, 6fr)',
      gap: 'var(--space-8)', padding: 'var(--space-8) 0', borderBottom: '1px solid var(--color-border)',
      alignItems: 'start',
    }}>
      <div>
        <CommandBlock command={command} comment={comment} />
        <h3 style={{ font: 'var(--text-h3)', letterSpacing: 'var(--tracking-h3)', color: 'var(--color-text-primary)', margin: 'var(--space-4) 0 var(--space-2)' }}>{title}</h3>
        <p style={{ font: 'var(--text-small)', color: 'var(--color-text-secondary)', margin: 0, maxWidth: '44ch' }}>{desc}</p>
      </div>
      <div style={{
        background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', overflowX: 'auto',
      }}>{children}</div>
    </div>
  );

  return (
    <section id="commands" style={{ maxWidth: 1280, margin: '0 auto', padding: 'var(--space-16) var(--space-8)' }}>
      <h2 style={{ font: 'var(--text-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--color-text-primary)', margin: 0 }}>Five commands.</h2>
      <p style={{ font: 'var(--text-body)', color: 'var(--color-text-secondary)', margin: 'var(--space-3) 0 var(--space-6)' }}>
        Each one reads local session files and prints. That's the whole product.
      </p>

      <Row command="aidash cost --month --by-agent" comment="spend, grouped however you ask" title="cost" desc="Costs by day, week, month, model, or agent. Computed against live model pricing, not estimates.">
        <div style={mono}>
          <div><span style={{ color: 'var(--color-text-muted)' }}>JUNE 2026</span></div>
          <div>claude-code <span style={{ color: 'var(--color-brand-deep)' }}>██████████████████</span> <span style={{ color: 'var(--color-brand-light)' }}>$127.40</span></div>
          <div>gemini-cli&nbsp;&nbsp;<span style={{ color: 'var(--color-brand-light)' }}>███</span> <span style={{ color: 'var(--color-brand-light)' }}>$14.92</span></div>
          <div>codex&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: 'var(--color-brand-faint)' }}>█</span> <span style={{ color: 'var(--color-brand-light)' }}>$4.88</span></div>
        </div>
      </Row>

      <Row command="aidash replay 9f3a-22c1" comment="step through any past session" title="replay" desc="Re-reads a session turn by turn: prompts, tool calls, tokens in and out, cost per turn.">
        <div style={mono}>
          <div><span style={{ color: 'var(--color-text-muted)' }}>turn 12/38</span> · user → assistant</div>
          <div>tools: <span style={{ color: 'var(--color-text-primary)' }}>Edit, Bash</span> · 14.2K in / 1.8K out</div>
          <div>cost this turn: <span style={{ color: 'var(--color-brand-light)' }}>$0.21</span> · cumulative: <span style={{ color: 'var(--color-brand-light)' }}>$2.07</span></div>
        </div>
      </Row>

      <Row command="aidash score --last" comment="0–100 efficiency, with the math shown" title="score" desc="Four weighted metrics, one number. Compare sessions, agents, or your own habits over time.">
        <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'center' }}>
          <ScoreMeter score={52} label="session e511961b" size="sm" />
          <div style={{ ...mono, fontSize: 12 }}>
            <div>prompt ratio&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: 'var(--color-text-primary)' }}>0.79</span> <span style={{ color: 'var(--color-warning)' }}>73</span></div>
            <div>tool efficiency&nbsp;<span style={{ color: 'var(--color-text-primary)' }}>0.12</span> <span style={{ color: 'var(--color-error)' }}>&nbsp;6</span></div>
            <div>token density&nbsp;&nbsp;&nbsp;<span style={{ color: 'var(--color-text-primary)' }}>765</span> <span style={{ color: 'var(--color-warning)' }}>74</span></div>
          </div>
        </div>
      </Row>

      <Row command="aidash rates" comment="current model pricing, cached locally" title="rates" desc="The pricing table aidash computes against. Updated from public price lists; works offline once cached.">
        <div style={mono}>
          <div><span style={{ color: 'var(--color-text-muted)' }}>MODEL</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: 'var(--color-text-muted)' }}>IN / OUT 1M</span>&nbsp;&nbsp;<span style={{ color: 'var(--color-text-muted)' }}>CACHE%</span></div>
          <div>claude-opus-4-8&nbsp;&nbsp;<span style={{ color: 'var(--color-brand-light)' }}>$3.00 / $15.00</span>&nbsp;&nbsp;<span style={{ color: 'var(--color-purple-light)' }}>95.6%</span></div>
          <div>claude-sonnet-4-6&nbsp;<span style={{ color: 'var(--color-brand-light)' }}>$3.00 / $15.00</span>&nbsp;&nbsp;<span style={{ color: 'var(--color-purple-light)' }}>95.7%</span></div>
        </div>
      </Row>

      <Row command='aidash search "auth"' comment="full-text search across every session" title="search" desc="Find that session where it finally worked — or where it broke. Searches prompts and outputs across all agents.">
        <div style={mono}>
          <div><span style={{ color: 'var(--color-brand-light)' }}>1 result</span> for "auth"</div>
          <div>3812a027 <Badge>claude_code</Badge> <span style={{ color: 'var(--color-text-muted)' }}>05-23</span> <span style={{ color: 'var(--color-brand-light)' }}>pricing-page-analysis</span></div>
          <div style={{ color: 'var(--color-text-muted)' }}>“…Failed to clone marketplace repo: SSH <span style={{ color: 'var(--color-warning)' }}>auth</span>…”</div>
        </div>
      </Row>
    </section>
  );
}

Object.assign(window, { LandingCommands });
