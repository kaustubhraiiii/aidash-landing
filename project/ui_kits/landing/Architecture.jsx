// aidash landing — Section 3: Data architecture (Detect → Parse → Analyze)
function LandingArchitecture() {
  const mono = { fontFamily: 'var(--font-mono)' };

  const Step = ({ n, title, body, children }) => (
    <div style={{
      background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)', padding: 'var(--space-6)', flex: 1, minWidth: 240,
    }}>
      <div style={{ ...mono, fontSize: 11, color: 'var(--color-brand-light)', letterSpacing: '0.08em', marginBottom: 'var(--space-3)' }}>
        {n}
      </div>
      <h3 style={{ font: 'var(--text-h3)', letterSpacing: 'var(--tracking-h3)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-2)' }}>{title}</h3>
      <p style={{ font: 'var(--text-small)', color: 'var(--color-text-secondary)', margin: '0 0 var(--space-4)' }}>{body}</p>
      <div style={{ ...mono, fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.8 }}>{children}</div>
    </div>
  );

  const Arrow = () => (
    <div className="arch-arrow" style={{ ...mono, color: 'var(--color-border-strong)', fontSize: 20, alignSelf: 'center' }}>→</div>
  );

  return (
    <section id="architecture" style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-surface)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'var(--space-16) var(--space-8)' }}>
        <h2 style={{ font: 'var(--text-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--color-text-primary)', margin: 0 }}>
          Read-only. Local. Verifiable.
        </h2>
        <p style={{ font: 'var(--text-body)', color: 'var(--color-text-secondary)', maxWidth: '62ch', margin: 'var(--space-3) 0 var(--space-8)' }}>
          aidash scans ~/.claude/, ~/.gemini/tmp/, and ~/.codex/ — whichever are present. Reads JSONL
          session files. Computes costs against live model pricing. Strictly read-only. Nothing leaves your machine.
        </p>
        <div className="arch-row" style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'stretch', flexWrap: 'wrap' }}>
          <Step n="01 · DETECT" title="Detect" body="Finds whichever agent directories exist. Zero config, zero auth.">
            <div>~/.claude/projects/</div>
            <div>~/.gemini/tmp/</div>
            <div>~/.codex/sessions/</div>
          </Step>
          <Arrow />
          <Step n="02 · PARSE" title="Parse" body="Reads JSONL session logs and normalizes turns, tools, and token counts across agents.">
            <div>{'{"role":"assistant",'}</div>
            <div>{'\u00a0"usage":{"input_tokens":'}</div>
            <div>{'\u00a014200, …}}'}</div>
          </Step>
          <Arrow />
          <Step n="03 · ANALYZE" title="Analyze" body="Computes costs against live model pricing and scores each session 0–100.">
            <div>cost &nbsp;<span style={{ color: 'var(--color-brand-light)' }}>$147.20</span></div>
            <div>sessions &nbsp;<span style={{ color: 'var(--color-text-primary)' }}>38</span></div>
            <div>avg score &nbsp;<span style={{ color: 'var(--color-warning)' }}>71</span></div>
          </Step>
        </div>
        <div style={{ ...mono, fontSize: 12, color: 'var(--color-text-muted)', marginTop: 'var(--space-6)', display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
          <span><span style={{ color: 'var(--color-brand-light)' }}>✓</span> no network calls during analysis</span>
          <span><span style={{ color: 'var(--color-brand-light)' }}>✓</span> no auth, no API keys</span>
          <span><span style={{ color: 'var(--color-brand-light)' }}>✓</span> no tracking, no telemetry</span>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { LandingArchitecture });
