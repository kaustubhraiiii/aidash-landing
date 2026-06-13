// aidash landing — top nav + hero (poster-style: data in the hero itself)
function LandingNav() {
  const { Button } = window.AidashDesignSystem_909875;
  return (
    <nav style={{
      display: 'flex', alignItems: 'center', gap: 'var(--space-6)',
      padding: 'var(--space-4) var(--space-8)', borderBottom: '1px solid var(--color-border)',
      position: 'sticky', top: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)', zIndex: 10,
    }}>
      <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <img src="../../assets/logo-mark.svg" width="22" height="22" alt="" />
        <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 18, letterSpacing: '-0.03em' }}>
          <span style={{ color: 'var(--color-brand-deep)' }}>ai</span>
          <span style={{ color: 'var(--color-purple-light)' }}>dash</span>
        </span>
      </a>
      <div style={{ flex: 1 }}></div>
      <div className="nav-links" style={{ display: 'flex', gap: 'var(--space-6)' }}>
        {[['Commands', '#commands'], ['Surfaces', '#surfaces'], ['How it works', '#architecture'], ['Scoring', '#scoring']].map(([t, h]) => (
          <a key={t} href={h} style={{
            color: 'var(--color-text-secondary)', textDecoration: 'none',
            fontFamily: 'var(--font-sans)', fontSize: 14,
          }}>{t}</a>
        ))}
      </div>
      <Button size="sm" variant="secondary" mono>GitHub ↗</Button>
    </nav>
  );
}

function LandingHero() {
  const { Button, TerminalWindow, CostTable, SparklineBar } = window.AidashDesignSystem_909875;

  const rows = [
    { date: '2026-06-08', agent: 'claude-code', input: '2.1M', output: '512K', cache: '11.4M', cost: '$12.40' },
    { date: '2026-06-09', agent: 'claude-code', input: '1.6M', output: '407K', cache: '9.8M', cost: '$10.07' },
    { date: '2026-06-09', agent: 'gemini-cli', input: '410K', output: '96K', cache: '—', cost: '$1.12' },
    { date: '2026-06-10', agent: 'claude-code', input: '1.2M', output: '340K', cache: '8.1M', cost: '$8.41' },
    { date: '2026-06-10', agent: 'codex', input: '233K', output: '61K', cache: '1.0M', cost: '$0.87' },
  ];
  const spark = [
    { label: '06-06', value: 2.14, display: '$2.14' },
    { label: '06-07', value: 4.88, display: '$4.88' },
    { label: '06-08', value: 12.40, display: '$12.40' },
    { label: '06-09', value: 11.19, display: '$11.19' },
    { label: '06-10', value: 9.28, display: '$9.28' },
  ];

  return (
    <header style={{ position: 'relative', overflow: 'hidden', borderBottom: '1px solid var(--color-border)' }}>
      {/* Watermark: ascending bar motif */}
      <img src="../../assets/logo-mark.svg" alt="" aria-hidden="true" style={{
        position: 'absolute', right: '-60px', bottom: '-80px', width: 560, height: 560,
        opacity: 0.05, pointerEvents: 'none',
      }} />
      <div className="hero-grid" style={{
        display: 'grid', gridTemplateColumns: 'minmax(380px, 1.05fr) minmax(420px, 1fr)',
        gap: 'var(--space-12)', alignItems: 'center', maxWidth: 1280, margin: '0 auto',
        padding: 'var(--space-24) var(--space-8) var(--space-16)', position: 'relative',
      }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-sans)', fontWeight: 800, letterSpacing: 'var(--tracking-hero)',
            fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1.05, color: 'var(--color-text-primary)', margin: 0,
          }}>
            Know what your AI coding stack is{' '}
            <span style={{ background: 'var(--gradient-brand)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>costing you.</span>
          </h1>
          <p style={{
            font: 'var(--text-body)', fontSize: 17, color: 'var(--color-text-secondary)',
            maxWidth: '46ch', margin: 'var(--space-6) 0 var(--space-8)',
          }}>
            Track usage, costs, and efficiency across Claude Code, Gemini CLI, and OpenAI Codex.
            No API keys. No config. Just your terminal.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <Button mono size="lg">pip install aidash</Button>
            <Button mono size="lg" variant="secondary">npm install -g aidash-ui</Button>
          </div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-text-muted)', marginTop: 'var(--space-4)' }}>
            local · read-only · no API keys required · <span style={{ color: 'var(--color-purple-light)' }}>aidash-ui</span> for the live dashboard
          </p>
        </div>
        <TerminalWindow title="aidash — cost">
          <div style={{ color: 'var(--color-text-muted)', marginBottom: 8 }}>
            <span style={{ userSelect: 'none' }}>$ </span>
            <span style={{ color: 'var(--color-brand-light)' }}>aidash</span>
            <span style={{ color: 'var(--color-text-primary)' }}> cost</span>
            <span> --week</span>
          </div>
          <CostTable rows={rows} />
          <div style={{ marginTop: 'var(--space-4)' }}>
            <SparklineBar rows={spark} maxChars={28} />
          </div>
        </TerminalWindow>
      </div>
    </header>
  );
}

Object.assign(window, { LandingNav, LandingHero });
