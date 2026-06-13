// aidash landing — Section: "Two surfaces, one dataset"
// Recreates the real CLI cost dashboard (green) and the aidash-ui live dashboard (purple).
function LandingDashboard() {
  const { TerminalWindow } = window.AidashDesignSystem_909875;
  const mono = { fontFamily: 'var(--font-mono)' };

  // ── aidash (CLI) — Cost Dashboard, recreated from `aidash cost` ──────────
  const cliRows = [
    { date: '2026-06-11', proj: 'aidash-cli', model: 'sonnet-4-6', in: '40', out: '21.4K', cost: '$1.2413' },
    { date: '2026-06-08', proj: 'aidash-cli', model: 'sonnet-4-6', in: '16.2K', out: '360.3K', cost: '$30.5104' },
    { date: '2026-06-06', proj: 'pricing-page-analysis', model: 'sonnet-4-6', in: '34', out: '7.2K', cost: '$0.5774' },
    { date: '2026-06-06', proj: 'aidash-cli', model: 'opus-4-8', in: '101.4K', out: '108.7K', cost: '$4.4426' },
    { date: '2026-06-06', proj: 'aidash-cli', model: 'opus-4-8', in: '94.1K', out: '574.6K', cost: '$27.8288' },
    { date: '2026-05-28', proj: 'code', model: 'opus-4-7', in: '180', out: '27.9K', cost: '$2.8957' },
    { date: '2026-05-26', proj: 'pricing-page-analysis', model: 'opus-4-7', in: '53.5K', out: '134.8K', cost: '$4.3817' },
    { date: '2026-05-25', proj: 'pricing-page-analysis', model: 'opus-4-7', in: '358', out: '409.4K', cost: '$21.2455' },
  ];
  const th = { padding: '5px 12px', textAlign: 'left', color: 'var(--color-text-primary)', fontWeight: 600, fontSize: 12, borderBottom: '1px solid var(--color-border-strong)', whiteSpace: 'nowrap' };
  const thR = { ...th, textAlign: 'right' };
  const td = { padding: '4px 12px', whiteSpace: 'nowrap', fontSize: 12.5 };
  const tdR = { ...td, textAlign: 'right' };

  const CliDashboard = () => (
    <table style={{ ...mono, borderCollapse: 'collapse', width: '100%', color: 'var(--color-text-secondary)' }}>
      <thead>
        <tr>
          <th style={th}>Date</th>
          <th style={th}>Agent</th>
          <th style={th}>Project</th>
          <th style={th}>Model</th>
          <th style={thR}>Input</th>
          <th style={thR}>Output</th>
          <th style={thR}>Cost</th>
        </tr>
      </thead>
      <tbody>
        {cliRows.map((r, i) => (
          <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
            <td style={{ ...td, color: 'var(--color-text-secondary)' }}>{r.date}</td>
            <td style={{ ...td, color: 'var(--color-text-muted)' }}>claude_code</td>
            <td style={{ ...td, color: 'var(--color-brand-light)' }}>{r.proj}</td>
            <td style={{ ...td, color: 'var(--color-text-muted)' }}>{r.model}</td>
            <td style={tdR}>{r.in}</td>
            <td style={tdR}>{r.out}</td>
            <td style={{ ...tdR, color: 'var(--color-cost)', fontWeight: 500 }}>{r.cost}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td style={{ ...td, color: 'var(--color-brand-light)', fontWeight: 600, paddingTop: 10 }} colSpan={4}>38 sessions</td>
          <td style={{ ...tdR, color: 'var(--color-text-primary)', fontWeight: 600, paddingTop: 10 }}>322.1K</td>
          <td style={{ ...tdR, color: 'var(--color-text-primary)', fontWeight: 600, paddingTop: 10 }}>3.3M</td>
          <td style={{ ...tdR, color: 'var(--color-brand-deep)', fontWeight: 700, paddingTop: 10 }}>$192.8822</td>
        </tr>
      </tfoot>
    </table>
  );

  // ── aidash-ui — Cost view, recreated from `aidash-ui cost` ───────────────
  const heat = [
    { day: '6/5', v: 0, disp: '$0' },
    { day: '6/6', v: 4.44, disp: '$4.44' },
    { day: '6/7', v: 0, disp: '$0' },
    { day: '6/8', v: 30.51, disp: '$30.51' },
    { day: '6/9', v: 0, disp: '$0' },
    { day: '6/10', v: 1.24, disp: '$1.24' },
    { day: '6/11', v: 1.35, disp: '$1.35' },
  ];
  const heatMax = Math.max(...heat.map((h) => h.v), 1);
  const trend = [
    { label: 'W20', value: 42, display: '42' },
    { label: 'W21', value: 58, display: '58' },
    { label: 'W22', value: 66, display: '66' },
    { label: 'W23', value: 60, display: '60' },
    { label: 'W24', value: 42, display: '42' },
  ];

  const UiDashboard = () => (
    <div style={mono}>
      <div style={{ fontWeight: 700, color: 'var(--color-text-primary)', fontSize: 14 }}>Cost — all</div>
      <div style={{ color: 'var(--color-text-muted)', fontSize: 12.5, marginBottom: 12 }}>
        38 sessions · 329.4M tokens · <span style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>$192.99</span>
      </div>
      <span style={{
        display: 'inline-block', padding: '3px 12px', borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--color-purple-mid)', color: 'var(--color-purple-light)',
        fontSize: 12, marginBottom: 16, whiteSpace: 'nowrap',
      }}>Claude Code</span>

      <div style={{ color: 'var(--color-purple-light)', fontWeight: 700, fontSize: 12.5, marginBottom: 6 }}>7-day spending</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginBottom: 18 }}>
        {heat.map((h) => {
          const frac = h.v / heatMax;
          return (
            <div key={h.day} style={{ display: 'grid', gridTemplateColumns: '34px 1fr 56px', gap: 10, alignItems: 'center' }}>
              <span style={{ color: 'var(--color-text-secondary)', fontSize: 12 }}>{h.day}</span>
              <span style={{
                height: 16, borderRadius: 3,
                background: `linear-gradient(90deg, rgba(124,58,237,${0.18 + frac * 0.5}) 0%, rgba(139,92,246,${0.10 + frac * 0.82}) 100%)`,
                outline: '1px solid rgba(139,92,246,0.18)',
              }}></span>
              <span style={{ color: 'var(--color-text-muted)', fontSize: 12, textAlign: 'right' }}>{h.disp}</span>
            </div>
          );
        })}
      </div>

      <div style={{ color: 'var(--color-purple-light)', fontWeight: 700, fontSize: 12.5, marginBottom: 6 }}>Score trend (last 8 weeks)</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {trend.map((t) => {
          const purple = ['var(--color-purple-faint)', 'var(--color-purple-light)', 'var(--color-purple-mid)', 'var(--color-purple-deep)'];
          const frac = t.value / 100;
          const chars = Math.max(1, Math.round(frac * 26));
          const color = purple[Math.min(3, Math.floor(frac * 4))];
          return (
            <div key={t.label} style={{ display: 'grid', gridTemplateColumns: '52px 1fr 32px', gap: 10, alignItems: 'center' }}>
              <span style={{ color: 'var(--color-text-muted)', fontSize: 12 }}>{t.label}</span>
              <span style={{ color, letterSpacing: '-1px', whiteSpace: 'nowrap', overflow: 'hidden' }}>{'\u2588'.repeat(chars)}</span>
              <span style={{ color: 'var(--color-text-secondary)', fontSize: 12, textAlign: 'right' }}>{t.display}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  // ── aidash-ui rates --compare ────────────────────────────────────────────
  const cmpHead = ['Agent', 'Sessions', 'Actual', 'Claude', 'Gemini', 'Codex', 'Cheapest'];
  const cmpRows = [
    ['Claude Code', '38', '$192.99', '$192.99', '$132.41', '$848.68', 'Gemini'],
    ['Gemini CLI', '12', '$41.20', '$58.90', '$41.20', '$190.44', 'Gemini'],
    ['Codex', '6', '$22.10', '$19.80', '$14.60', '$22.10', 'Gemini'],
  ];

  const sectionTitle = { font: 'var(--text-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--color-text-primary)', margin: 0 };
  const surfaceLabel = (color) => ({ ...mono, fontSize: 11, letterSpacing: '0.08em', color, marginBottom: 10, textTransform: 'uppercase' });

  return (
    <section id="surfaces" style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-surface)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'var(--space-16) var(--space-8)' }}>
        <h2 style={sectionTitle}>
          Two surfaces. <span style={{ background: 'var(--gradient-brand)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>One dataset.</span>
        </h2>
        <p style={{ font: 'var(--text-body)', color: 'var(--color-text-secondary)', maxWidth: '60ch', margin: 'var(--space-3) 0 var(--space-8)' }}>
          The <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--color-brand-light)' }}>aidash</span> CLI prints straight to your terminal.
          {' '}<span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--color-purple-light)' }}>aidash-ui</span> renders the same local sessions as a live dashboard. Same numbers, two readings.
        </p>

        <div className="surfaces-grid" style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 'var(--space-6)', alignItems: 'start' }}>
          <div>
            <div style={surfaceLabel('var(--color-brand-light)')}>aidash · the CLI · green</div>
            <TerminalWindow title="aidash — cost">
              <div style={{ color: 'var(--color-text-muted)', marginBottom: 10 }}>
                <span style={{ userSelect: 'none' }}>$ </span>
                <span style={{ color: 'var(--color-brand-light)' }}>aidash</span>
                <span style={{ color: 'var(--color-text-primary)' }}> cost</span>
              </div>
              <CliDashboard />
            </TerminalWindow>
          </div>
          <div>
            <div style={surfaceLabel('var(--color-purple-light)')}>aidash-ui · the live UI · purple</div>
            <TerminalWindow title="aidash-ui — cost">
              <UiDashboard />
            </TerminalWindow>
          </div>
        </div>

        <div style={{ marginTop: 'var(--space-8)' }}>
          <div style={surfaceLabel('var(--color-purple-light)')}>aidash-ui rates --compare · what each agent would cost elsewhere</div>
          <TerminalWindow title="aidash-ui — rates --compare">
            <div style={{ ...mono, fontWeight: 700, color: 'var(--color-purple-light)', fontSize: 13, marginBottom: 12 }}>Rates — compare — all</div>
            <table style={{ ...mono, borderCollapse: 'collapse', width: '100%' }}>
              <thead>
                <tr>
                  {cmpHead.map((h, i) => (
                    <th key={h} style={{ padding: '5px 14px', textAlign: i === 0 ? 'left' : 'right', color: 'var(--color-purple-light)', fontWeight: 700, fontSize: 12, borderBottom: '1px solid var(--color-border-strong)', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cmpRows.map((row, ri) => (
                  <tr key={ri} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    {row.map((cell, ci) => {
                      const isAgent = ci === 0;
                      const isActual = ci === 2;
                      const isCheapest = ci === cmpHead.length - 1;
                      let color = 'var(--color-text-secondary)';
                      if (isAgent) color = 'var(--color-text-primary)';
                      if (isActual) color = 'var(--color-cost)';
                      if (isCheapest) color = 'var(--color-purple-light)';
                      return (
                        <td key={ci} style={{ padding: '6px 14px', textAlign: isAgent ? 'left' : 'right', color, fontWeight: isActual || isCheapest ? 600 : 400, fontSize: 12.5, whiteSpace: 'nowrap' }}>{cell}</td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ ...mono, fontSize: 12, color: 'var(--color-text-muted)', marginTop: 12 }}>
              actual vs. the same sessions repriced against each provider · cheapest column is advisory only
            </div>
          </TerminalWindow>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { LandingDashboard });
