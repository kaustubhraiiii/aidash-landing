import React from 'react';

/**
 * aidash SparklineBar — █-character horizontal bars labeled with dates and costs.
 * Color maps to magnitude across a ramp: lightest = lowest, deepest = highest.
 * ramp="green" (default, CLI) or "purple" (aidash-ui dashboard).
 */
export function SparklineBar({ rows = [], maxChars = 34, ramp = 'green', style, ...rest }) {
  const ramps = {
    green: [
      'var(--color-brand-faint)',
      'var(--color-brand-light)',
      'var(--color-brand-mid)',
      'var(--color-brand-deep)',
    ],
    purple: [
      'var(--color-purple-faint)',
      'var(--color-purple-light)',
      'var(--color-purple-mid)',
      'var(--color-purple-deep)',
    ],
  };
  const rampColors = ramps[ramp] || ramps.green;
  const values = rows.map((r) => r.value || 0);
  const max = Math.max(...values, 1);

  return (
    <div
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        ...style,
      }}
      {...rest}
    >
      {rows.map((r, i) => {
        const frac = (r.value || 0) / max;
        const chars = Math.max(1, Math.round(frac * maxChars));
        const color = rampColors[Math.min(3, Math.floor(frac * 4))];
        return (
          <div
            key={i}
            style={{
              display: 'grid',
              gridTemplateColumns: '64px 1fr 72px',
              gap: 'var(--space-4)',
              alignItems: 'center',
            }}
          >
            <span style={{ color: 'var(--color-text-muted)', fontSize: 12 }}>{r.label}</span>
            <span style={{ color, letterSpacing: '-1px', whiteSpace: 'nowrap', overflow: 'hidden' }}>
              {'█'.repeat(chars)}
            </span>
            <span style={{ color: 'var(--color-text-secondary)', fontSize: 12, textAlign: 'right' }}>
              {r.display}
            </span>
          </div>
        );
      })}
    </div>
  );
}
