import React from 'react';

/**
 * aidash Button — pill-shaped. Primary CTAs are brand green with monospace
 * labels (install commands are the canonical CTA). Hover lightens one ramp step.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  mono = false,
  disabled = false,
  children,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const sizes = {
    sm: { padding: '6px 14px', fontSize: 13, height: 32 },
    md: { padding: '10px 22px', fontSize: 14, height: 44 },
    lg: { padding: '12px 28px', fontSize: 16, height: 52 },
  };
  const s = sizes[size] || sizes.md;

  const variants = {
    primary: {
      background: hover && !disabled ? 'var(--color-brand-mid)' : 'var(--color-brand-deep)',
      color: '#04130A',
      border: '1px solid transparent',
      fontWeight: 600,
    },
    secondary: {
      background: hover && !disabled ? 'var(--color-bg-elevated)' : 'transparent',
      color: 'var(--color-text-secondary)',
      border: '1px solid var(--color-border-strong)',
      fontWeight: 500,
    },
    ghost: {
      background: hover && !disabled ? 'var(--color-bg-surface)' : 'transparent',
      color: hover && !disabled ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
      border: '1px solid transparent',
      fontWeight: 500,
    },
  };
  const v = variants[variant] || variants.primary;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        borderRadius: 'var(--radius-pill)',
        fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transform: active && !disabled ? 'translateY(1px)' : 'none',
        transition: 'background 120ms ease, color 120ms ease',
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        ...s,
        ...v,
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
