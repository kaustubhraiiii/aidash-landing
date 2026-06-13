import React from 'react';

/**
 * aidash TerminalWindow — macOS-style terminal chrome: traffic lights,
 * mono window title, near-black body. All product data lives inside one of these.
 */
export function TerminalWindow({ title = 'aidash — cost', children, style, ...rest }) {
  return (
    <div
      style={{
        background: 'var(--color-bg-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
        ...style,
      }}
      {...rest}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '10px 14px',
          background: 'var(--color-bg-elevated)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FF5F57' }}></span>
        <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FEBC2E' }}></span>
        <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28C840' }}></span>
        <span
          style={{
            flex: 1,
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: 'var(--color-text-muted)',
            marginRight: 49, /* balance the dots */
          }}
        >
          {title}
        </span>
      </div>
      <div
        style={{
          padding: 'var(--space-4)',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-mono-size)',
          lineHeight: 1.6,
          color: 'var(--color-text-secondary)',
          overflowX: 'auto',
        }}
      >
        {children}
      </div>
    </div>
  );
}
