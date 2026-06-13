import React from 'react';

/**
 * aidash Badge — small pill label for agent names and ratings.
 * 12px JetBrains Mono, lowercase by convention.
 */
export function Badge({ variant = 'agent', children, style, ...rest }) {
  const variants = {
    agent: {
      color: 'var(--color-text-secondary)',
      background: 'var(--color-bg-elevated)',
      border: '1px solid var(--color-border-strong)',
    },
    good: {
      color: 'var(--color-brand-light)',
      background: 'rgba(63, 168, 90, 0.12)',
      border: '1px solid rgba(63, 168, 90, 0.35)',
    },
    ok: {
      color: 'var(--color-warning)',
      background: 'rgba(245, 158, 11, 0.10)',
      border: '1px solid rgba(245, 158, 11, 0.30)',
    },
    poor: {
      color: 'var(--color-error)',
      background: 'rgba(239, 68, 68, 0.10)',
      border: '1px solid rgba(239, 68, 68, 0.30)',
    },
    terminal: {
      color: 'var(--color-accent-terminal)',
      background: 'rgba(139, 92, 246, 0.10)',
      border: '1px solid rgba(139, 92, 246, 0.30)',
    },
  };
  const v = variants[variant] || variants.agent;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '3px 10px',
        borderRadius: 'var(--radius-pill)',
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        lineHeight: '16px',
        whiteSpace: 'nowrap',
        ...v,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
