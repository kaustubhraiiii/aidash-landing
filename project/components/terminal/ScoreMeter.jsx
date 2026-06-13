import React from 'react';

/**
 * aidash ScoreMeter — the 0–100 efficiency score: large mono number with a
 * thin progress bar. Red < 50, yellow 50–75, green > 75.
 */
export function ScoreMeter({ score = 0, label, size = 'md', style, ...rest }) {
  const clamped = Math.max(0, Math.min(100, score));
  const color =
    clamped < 50 ? 'var(--score-poor)' : clamped <= 75 ? 'var(--score-ok)' : 'var(--score-good)';

  const numSize = size === 'lg' ? 64 : size === 'sm' ? 28 : 44;

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 'var(--space-2)', minWidth: 140, ...style }} {...rest}>
      <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: numSize, lineHeight: 1, color }}>
        {clamped}
        <span style={{ fontSize: Math.round(numSize * 0.4), color: 'var(--color-text-muted)', fontWeight: 400 }}>
          /100
        </span>
      </div>
      <div
        style={{
          height: 3,
          borderRadius: 'var(--radius-pill)',
          background: 'var(--color-bg-card)',
          overflow: 'hidden',
        }}
      >
        <div style={{ width: `${clamped}%`, height: '100%', background: color }}></div>
      </div>
      {label && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-muted)' }}>
          {label}
        </div>
      )}
    </div>
  );
}
