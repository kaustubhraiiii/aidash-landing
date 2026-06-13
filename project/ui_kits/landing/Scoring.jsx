// aidash landing — Section 4: Scoring methodology + Section 5: Install + footer
function LandingScoring() {
  const { ScoreMeter } = window.AidashDesignSystem_909875;
  const metrics = [
    { name: 'Prompt-to-completion ratio', weight: 30, desc: 'Bad: ten prompts to land one change. Good: one prompt, one diff, done.' },
    { name: 'Tool call efficiency', weight: 25, desc: 'Bad: the agent rereads the same file six times. Good: each call advances the task.' },
    { name: 'Token density', weight: 25, desc: 'Bad: bloated context resent every turn. Good: lean turns, cached where possible.' },
    { name: 'Session focus', weight: 20, desc: 'Bad: one session wanders across four tasks. Good: one task, opened and closed.' },
  ];

  return (
    <section id="scoring" style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="score-grid" style={{
        maxWidth: 1280, margin: '0 auto', padding: 'var(--space-16) var(--space-8)',
        display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1.4fr)', gap: 'var(--space-12)',
      }}>
        <div>
          <h2 style={{ font: 'var(--text-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--color-text-primary)', margin: 0 }}>
            The score shows its math.
          </h2>
          <p style={{ font: 'var(--text-body)', color: 'var(--color-text-secondary)', margin: 'var(--space-3) 0 var(--space-8)', maxWidth: '40ch' }}>
            Every session gets a 0–100 efficiency score from four weighted metrics. No black box — run
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--color-purple-light)' }}> aidash score --last</span> and check the arithmetic yourself.
          </p>
          <ScoreMeter score={52} size="lg" label="session e511961b · room for improvement" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', justifyContent: 'center' }}>
          {metrics.map((m) => (
            <div key={m.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-2)' }}>
                <span style={{ font: 'var(--text-h3)', letterSpacing: 'var(--tracking-h3)', color: 'var(--color-text-primary)' }}>{m.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-brand-light)' }}>{m.weight}%</span>
              </div>
              <div style={{ height: 4, borderRadius: 'var(--radius-pill)', background: 'var(--color-bg-card)', overflow: 'hidden', marginBottom: 'var(--space-2)' }}>
                <div style={{ width: `${(m.weight / 30) * 100}%`, height: '100%', background: 'var(--color-brand-deep)' }}></div>
              </div>
              <p style={{ font: 'var(--text-small)', color: 'var(--color-text-muted)', margin: 0 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LandingInstall() {
  const { CommandBlock } = window.AidashDesignSystem_909875;
  return (
    <section style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-surface)' }}>
      <div style={{ maxWidth: 880, margin: '0 auto', padding: 'var(--space-16) var(--space-8)', textAlign: 'center' }}>
        <h2 style={{ font: 'var(--text-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--color-text-primary)', margin: '0 0 var(--space-8)' }}>
          Install in one line.
        </h2>
        <div className="install-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', textAlign: 'left' }}>
          <div>
            <CommandBlock command="pip install aidash" />
            <p style={{ font: 'var(--text-small)', color: 'var(--color-text-muted)', margin: 'var(--space-2) 0 0' }}>The CLI — cost, replay, score, rates, search.</p>
          </div>
          <div>
            <CommandBlock command="npm install -g aidash-ui" />
            <p style={{ font: 'var(--text-small)', color: 'var(--color-text-muted)', margin: 'var(--space-2) 0 0' }}>The terminal UI — same data, live dashboard in your terminal.</p>
          </div>
        </div>
        <p style={{ marginTop: 'var(--space-8)' }}>
          <a href="#" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--color-text-secondary)', textDecoration: 'none', borderBottom: '1px solid var(--color-border-strong)' }}>
            github.com/aidash/aidash ↗
          </a>
        </p>
      </div>
      <footer style={{ borderTop: '1px solid var(--color-border)', padding: 'var(--space-6) var(--space-8)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <img src="../../assets/logo-mark.svg" width="16" height="16" alt="" />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-text-muted)' }}>
          aidash — local, read-only, no API keys. MIT license.
        </span>
      </footer>
    </section>
  );
}

Object.assign(window, { LandingScoring, LandingInstall });
