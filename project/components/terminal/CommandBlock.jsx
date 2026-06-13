import React from 'react';

/**
 * aidash CommandBlock — dark code block: command in brand green, args in white,
 * flags muted. Copy button appears on hover.
 */
export function CommandBlock({ command = '', comment, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const copy = () => {
    try {
      navigator.clipboard.writeText(command);
    } catch (e) { /* clipboard unavailable in some sandboxes */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const tokens = command.split(' ').map((tok, i) => {
    let color = 'var(--color-text-primary)';
    if (i === 0) color = 'var(--color-brand-light)';
    else if (tok.startsWith('-')) color = 'var(--color-text-muted)';
    return (
      <span key={i} style={{ color }}>
        {tok}
        {' '}
      </span>
    );
  });

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        background: 'var(--color-bg-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 16px',
        fontFamily: 'var(--font-mono)',
        fontSize: 14,
        lineHeight: 1.5,
        ...style,
      }}
      {...rest}
    >
      {comment && (
        <div style={{ color: 'var(--color-text-muted)', fontSize: 12, marginBottom: 4 }}>
          # {comment}
        </div>
      )}
      <div style={{ whiteSpace: 'nowrap', overflowX: 'auto', paddingRight: 56 }}>
        <span style={{ color: 'var(--color-text-muted)', userSelect: 'none' }}>$ </span>
        {tokens}
      </div>
      <button
        type="button"
        onClick={copy}
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          opacity: hover || copied ? 1 : 0,
          transition: 'opacity 120ms ease',
          background: 'var(--color-bg-elevated)',
          border: '1px solid var(--color-border-strong)',
          borderRadius: 'var(--radius-sm)',
          color: copied ? 'var(--color-brand-light)' : 'var(--color-text-secondary)',
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          padding: '4px 8px',
          cursor: 'pointer',
        }}
      >
        {copied ? 'copied' : 'copy'}
      </button>
    </div>
  );
}
