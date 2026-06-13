/* @ds-bundle: {"format":3,"namespace":"AidashDesignSystem_909875","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"CommandBlock","sourcePath":"components/terminal/CommandBlock.jsx"},{"name":"CostTable","sourcePath":"components/terminal/CostTable.jsx"},{"name":"ScoreMeter","sourcePath":"components/terminal/ScoreMeter.jsx"},{"name":"SparklineBar","sourcePath":"components/terminal/SparklineBar.jsx"},{"name":"TerminalWindow","sourcePath":"components/terminal/TerminalWindow.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"05533675813b","components/core/Button.jsx":"947ac513c0d5","components/terminal/CommandBlock.jsx":"2bfea8076de7","components/terminal/CostTable.jsx":"6c09ca62566c","components/terminal/ScoreMeter.jsx":"1bc60a661b87","components/terminal/SparklineBar.jsx":"3c097a85d17e","components/terminal/TerminalWindow.jsx":"1c17ff8ce154","ui_kits/landing/Architecture.jsx":"23fd9d6d7711","ui_kits/landing/Commands.jsx":"c9da290831bc","ui_kits/landing/Dashboard.jsx":"98bb44a612b3","ui_kits/landing/Hero.jsx":"7b3b9fe2d1f1","ui_kits/landing/Scoring.jsx":"608e9efe12f3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AidashDesignSystem_909875 = window.AidashDesignSystem_909875 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * aidash Badge — small pill label for agent names and ratings.
 * 12px JetBrains Mono, lowercase by convention.
 */
function Badge({
  variant = 'agent',
  children,
  style,
  ...rest
}) {
  const variants = {
    agent: {
      color: 'var(--color-text-secondary)',
      background: 'var(--color-bg-elevated)',
      border: '1px solid var(--color-border-strong)'
    },
    good: {
      color: 'var(--color-brand-light)',
      background: 'rgba(63, 168, 90, 0.12)',
      border: '1px solid rgba(63, 168, 90, 0.35)'
    },
    ok: {
      color: 'var(--color-warning)',
      background: 'rgba(245, 158, 11, 0.10)',
      border: '1px solid rgba(245, 158, 11, 0.30)'
    },
    poor: {
      color: 'var(--color-error)',
      background: 'rgba(239, 68, 68, 0.10)',
      border: '1px solid rgba(239, 68, 68, 0.30)'
    },
    terminal: {
      color: 'var(--color-accent-terminal)',
      background: 'rgba(139, 92, 246, 0.10)',
      border: '1px solid rgba(139, 92, 246, 0.30)'
    }
  };
  const v = variants[variant] || variants.agent;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * aidash Button — pill-shaped. Primary CTAs are brand green with monospace
 * labels (install commands are the canonical CTA). Hover lightens one ramp step.
 */
function Button({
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
    sm: {
      padding: '6px 14px',
      fontSize: 13,
      height: 32
    },
    md: {
      padding: '10px 22px',
      fontSize: 14,
      height: 44
    },
    lg: {
      padding: '12px 28px',
      fontSize: 16,
      height: 52
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: hover && !disabled ? 'var(--color-brand-mid)' : 'var(--color-brand-deep)',
      color: '#04130A',
      border: '1px solid transparent',
      fontWeight: 600
    },
    secondary: {
      background: hover && !disabled ? 'var(--color-bg-elevated)' : 'transparent',
      color: 'var(--color-text-secondary)',
      border: '1px solid var(--color-border-strong)',
      fontWeight: 500
    },
    ghost: {
      background: hover && !disabled ? 'var(--color-bg-surface)' : 'transparent',
      color: hover && !disabled ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
      border: '1px solid transparent',
      fontWeight: 500
    }
  };
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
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
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/terminal/CommandBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * aidash CommandBlock — dark code block: command in brand green, args in white,
 * flags muted. Copy button appears on hover.
 */
function CommandBlock({
  command = '',
  comment,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    try {
      navigator.clipboard.writeText(command);
    } catch (e) {/* clipboard unavailable in some sandboxes */}
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  const tokens = command.split(' ').map((tok, i) => {
    let color = 'var(--color-text-primary)';
    if (i === 0) color = 'var(--color-brand-light)';else if (tok.startsWith('-')) color = 'var(--color-text-muted)';
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        color
      }
    }, tok, ' ');
  });
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      background: 'var(--color-bg-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      padding: '14px 16px',
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      lineHeight: 1.5,
      ...style
    }
  }, rest), comment && /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--color-text-muted)',
      fontSize: 12,
      marginBottom: 4
    }
  }, "# ", comment), /*#__PURE__*/React.createElement("div", {
    style: {
      whiteSpace: 'nowrap',
      overflowX: 'auto',
      paddingRight: 56
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-muted)',
      userSelect: 'none'
    }
  }, "$ "), tokens), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: copy,
    style: {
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
      cursor: 'pointer'
    }
  }, copied ? 'copied' : 'copy'));
}
Object.assign(__ds_scope, { CommandBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/terminal/CommandBlock.jsx", error: String((e && e.message) || e) }); }

// components/terminal/CostTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * aidash CostTable — monospace data table: Date, Agent, Input, Output, Cache, Cost.
 * Muted headers, alternating row shading, cost column in brand green.
 */
function CostTable({
  rows = [],
  showTotal = true,
  style,
  ...rest
}) {
  const cols = [{
    key: 'date',
    label: 'DATE',
    align: 'left'
  }, {
    key: 'agent',
    label: 'AGENT',
    align: 'left'
  }, {
    key: 'input',
    label: 'INPUT',
    align: 'right'
  }, {
    key: 'output',
    label: 'OUTPUT',
    align: 'right'
  }, {
    key: 'cache',
    label: 'CACHE',
    align: 'right'
  }, {
    key: 'cost',
    label: 'COST',
    align: 'right'
  }];
  const total = rows.reduce((sum, r) => {
    const n = parseFloat(String(r.cost).replace(/[^0-9.]/g, ''));
    return sum + (isNaN(n) ? 0 : n);
  }, 0);
  const cell = align => ({
    padding: '6px 12px',
    textAlign: align,
    whiteSpace: 'nowrap'
  });
  return /*#__PURE__*/React.createElement("table", _extends({
    style: {
      borderCollapse: 'collapse',
      width: '100%',
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--color-text-secondary)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      borderBottom: '1px solid var(--color-border-strong)'
    }
  }, cols.map(c => /*#__PURE__*/React.createElement("th", {
    key: c.key,
    style: {
      ...cell(c.align),
      color: 'var(--color-text-muted)',
      fontWeight: 500,
      fontSize: 11,
      letterSpacing: '0.06em'
    }
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      background: i % 2 === 1 ? 'var(--color-bg-elevated)' : 'transparent',
      borderBottom: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: cell('left')
  }, r.date), /*#__PURE__*/React.createElement("td", {
    style: cell('left')
  }, r.agent), /*#__PURE__*/React.createElement("td", {
    style: cell('right')
  }, r.input), /*#__PURE__*/React.createElement("td", {
    style: cell('right')
  }, r.output), /*#__PURE__*/React.createElement("td", {
    style: cell('right')
  }, r.cache), /*#__PURE__*/React.createElement("td", {
    style: {
      ...cell('right'),
      color: 'var(--color-brand-light)',
      fontWeight: 500
    }
  }, r.cost)))), showTotal && rows.length > 0 && /*#__PURE__*/React.createElement("tfoot", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 5,
    style: {
      ...cell('right'),
      color: 'var(--color-text-muted)',
      fontSize: 11,
      letterSpacing: '0.06em'
    }
  }, "TOTAL"), /*#__PURE__*/React.createElement("td", {
    style: {
      ...cell('right'),
      color: 'var(--color-brand-deep)',
      fontWeight: 600
    }
  }, "$", total.toFixed(2)))));
}
Object.assign(__ds_scope, { CostTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/terminal/CostTable.jsx", error: String((e && e.message) || e) }); }

// components/terminal/ScoreMeter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * aidash ScoreMeter — the 0–100 efficiency score: large mono number with a
 * thin progress bar. Red < 50, yellow 50–75, green > 75.
 */
function ScoreMeter({
  score = 0,
  label,
  size = 'md',
  style,
  ...rest
}) {
  const clamped = Math.max(0, Math.min(100, score));
  const color = clamped < 50 ? 'var(--score-poor)' : clamped <= 75 ? 'var(--score-ok)' : 'var(--score-good)';
  const numSize = size === 'lg' ? 64 : size === 'sm' ? 28 : 44;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      minWidth: 140,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 600,
      fontSize: numSize,
      lineHeight: 1,
      color
    }
  }, clamped, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: Math.round(numSize * 0.4),
      color: 'var(--color-text-muted)',
      fontWeight: 400
    }
  }, "/100")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 3,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--color-bg-card)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${clamped}%`,
      height: '100%',
      background: color
    }
  })), label && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--color-text-muted)'
    }
  }, label));
}
Object.assign(__ds_scope, { ScoreMeter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/terminal/ScoreMeter.jsx", error: String((e && e.message) || e) }); }

// components/terminal/SparklineBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * aidash SparklineBar — █-character horizontal bars labeled with dates and costs.
 * Color maps to magnitude across a ramp: lightest = lowest, deepest = highest.
 * ramp="green" (default, CLI) or "purple" (aidash-ui dashboard).
 */
function SparklineBar({
  rows = [],
  maxChars = 34,
  ramp = 'green',
  style,
  ...rest
}) {
  const ramps = {
    green: ['var(--color-brand-faint)', 'var(--color-brand-light)', 'var(--color-brand-mid)', 'var(--color-brand-deep)'],
    purple: ['var(--color-purple-faint)', 'var(--color-purple-light)', 'var(--color-purple-mid)', 'var(--color-purple-deep)']
  };
  const rampColors = ramps[ramp] || ramps.green;
  const values = rows.map(r => r.value || 0);
  const max = Math.max(...values, 1);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      ...style
    }
  }, rest), rows.map((r, i) => {
    const frac = (r.value || 0) / max;
    const chars = Math.max(1, Math.round(frac * maxChars));
    const color = rampColors[Math.min(3, Math.floor(frac * 4))];
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'grid',
        gridTemplateColumns: '64px 1fr 72px',
        gap: 'var(--space-4)',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--color-text-muted)',
        fontSize: 12
      }
    }, r.label), /*#__PURE__*/React.createElement("span", {
      style: {
        color,
        letterSpacing: '-1px',
        whiteSpace: 'nowrap',
        overflow: 'hidden'
      }
    }, '█'.repeat(chars)), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--color-text-secondary)',
        fontSize: 12,
        textAlign: 'right'
      }
    }, r.display));
  }));
}
Object.assign(__ds_scope, { SparklineBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/terminal/SparklineBar.jsx", error: String((e && e.message) || e) }); }

// components/terminal/TerminalWindow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * aidash TerminalWindow — macOS-style terminal chrome: traffic lights,
 * mono window title, near-black body. All product data lives inside one of these.
 */
function TerminalWindow({
  title = 'aidash — cost',
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--color-bg-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 14px',
      background: 'var(--color-bg-elevated)',
      borderBottom: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      background: '#FF5F57'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      background: '#FEBC2E'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      background: '#28C840'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--color-text-muted)',
      marginRight: 49 /* balance the dots */
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-4)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-mono-size)',
      lineHeight: 1.6,
      color: 'var(--color-text-secondary)',
      overflowX: 'auto'
    }
  }, children));
}
Object.assign(__ds_scope, { TerminalWindow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/terminal/TerminalWindow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Architecture.jsx
try { (() => {
// aidash landing — Section 3: Data architecture (Detect → Parse → Analyze)
function LandingArchitecture() {
  const mono = {
    fontFamily: 'var(--font-mono)'
  };
  const Step = ({
    n,
    title,
    body,
    children
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-bg-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-6)',
      flex: 1,
      minWidth: 240
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...mono,
      fontSize: 11,
      color: 'var(--color-brand-light)',
      letterSpacing: '0.08em',
      marginBottom: 'var(--space-3)'
    }
  }, n), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)',
      letterSpacing: 'var(--tracking-h3)',
      color: 'var(--color-text-primary)',
      margin: '0 0 var(--space-2)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-small)',
      color: 'var(--color-text-secondary)',
      margin: '0 0 var(--space-4)'
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      ...mono,
      fontSize: 12,
      color: 'var(--color-text-muted)',
      lineHeight: 1.8
    }
  }, children));
  const Arrow = () => /*#__PURE__*/React.createElement("div", {
    className: "arch-arrow",
    style: {
      ...mono,
      color: 'var(--color-border-strong)',
      fontSize: 20,
      alignSelf: 'center'
    }
  }, "\u2192");
  return /*#__PURE__*/React.createElement("section", {
    id: "architecture",
    style: {
      borderTop: '1px solid var(--color-border)',
      background: 'var(--color-bg-surface)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: 'var(--space-16) var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: 'var(--tracking-h1)',
      color: 'var(--color-text-primary)',
      margin: 0
    }
  }, "Read-only. Local. Verifiable."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--color-text-secondary)',
      maxWidth: '62ch',
      margin: 'var(--space-3) 0 var(--space-8)'
    }
  }, "aidash scans ~/.claude/, ~/.gemini/tmp/, and ~/.codex/ \u2014 whichever are present. Reads JSONL session files. Computes costs against live model pricing. Strictly read-only. Nothing leaves your machine."), /*#__PURE__*/React.createElement("div", {
    className: "arch-row",
    style: {
      display: 'flex',
      gap: 'var(--space-4)',
      alignItems: 'stretch',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Step, {
    n: "01 \xB7 DETECT",
    title: "Detect",
    body: "Finds whichever agent directories exist. Zero config, zero auth."
  }, /*#__PURE__*/React.createElement("div", null, "~/.claude/projects/"), /*#__PURE__*/React.createElement("div", null, "~/.gemini/tmp/"), /*#__PURE__*/React.createElement("div", null, "~/.codex/sessions/")), /*#__PURE__*/React.createElement(Arrow, null), /*#__PURE__*/React.createElement(Step, {
    n: "02 \xB7 PARSE",
    title: "Parse",
    body: "Reads JSONL session logs and normalizes turns, tools, and token counts across agents."
  }, /*#__PURE__*/React.createElement("div", null, '{"role":"assistant",'), /*#__PURE__*/React.createElement("div", null, '\u00a0"usage":{"input_tokens":'), /*#__PURE__*/React.createElement("div", null, '\u00a014200, …}}')), /*#__PURE__*/React.createElement(Arrow, null), /*#__PURE__*/React.createElement(Step, {
    n: "03 \xB7 ANALYZE",
    title: "Analyze",
    body: "Computes costs against live model pricing and scores each session 0\u2013100."
  }, /*#__PURE__*/React.createElement("div", null, "cost \xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "$147.20")), /*#__PURE__*/React.createElement("div", null, "sessions \xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-primary)'
    }
  }, "38")), /*#__PURE__*/React.createElement("div", null, "avg score \xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-warning)'
    }
  }, "71")))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...mono,
      fontSize: 12,
      color: 'var(--color-text-muted)',
      marginTop: 'var(--space-6)',
      display: 'flex',
      gap: 'var(--space-6)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "\u2713"), " no network calls during analysis"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "\u2713"), " no auth, no API keys"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "\u2713"), " no tracking, no telemetry"))));
}
Object.assign(window, {
  LandingArchitecture
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Architecture.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Commands.jsx
try { (() => {
// aidash landing — Section 2: Commands. Two-column rows: command left, output glimpse right.
function LandingCommands() {
  const {
    CommandBlock,
    Badge,
    ScoreMeter,
    SparklineBar
  } = window.AidashDesignSystem_909875;
  const mono = {
    fontFamily: 'var(--font-mono)',
    fontSize: 13,
    color: 'var(--color-text-secondary)',
    lineHeight: 1.7
  };
  const Row = ({
    command,
    comment,
    title,
    desc,
    children
  }) => /*#__PURE__*/React.createElement("div", {
    className: "cmd-row",
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(300px, 5fr) minmax(300px, 6fr)',
      gap: 'var(--space-8)',
      padding: 'var(--space-8) 0',
      borderBottom: '1px solid var(--color-border)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CommandBlock, {
    command: command,
    comment: comment
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)',
      letterSpacing: 'var(--tracking-h3)',
      color: 'var(--color-text-primary)',
      margin: 'var(--space-4) 0 var(--space-2)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-small)',
      color: 'var(--color-text-secondary)',
      margin: 0,
      maxWidth: '44ch'
    }
  }, desc)), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-bg-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-4)',
      overflowX: 'auto'
    }
  }, children));
  return /*#__PURE__*/React.createElement("section", {
    id: "commands",
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: 'var(--space-16) var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: 'var(--tracking-h1)',
      color: 'var(--color-text-primary)',
      margin: 0
    }
  }, "Five commands."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--color-text-secondary)',
      margin: 'var(--space-3) 0 var(--space-6)'
    }
  }, "Each one reads local session files and prints. That's the whole product."), /*#__PURE__*/React.createElement(Row, {
    command: "aidash cost --month --by-agent",
    comment: "spend, grouped however you ask",
    title: "cost",
    desc: "Costs by day, week, month, model, or agent. Computed against live model pricing, not estimates."
  }, /*#__PURE__*/React.createElement("div", {
    style: mono
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "JUNE 2026")), /*#__PURE__*/React.createElement("div", null, "claude-code ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-deep)'
    }
  }, "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "$127.40")), /*#__PURE__*/React.createElement("div", null, "gemini-cli\xA0\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "\u2588\u2588\u2588"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "$14.92")), /*#__PURE__*/React.createElement("div", null, "codex\xA0\xA0\xA0\xA0\xA0\xA0\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-faint)'
    }
  }, "\u2588"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "$4.88")))), /*#__PURE__*/React.createElement(Row, {
    command: "aidash replay 9f3a-22c1",
    comment: "step through any past session",
    title: "replay",
    desc: "Re-reads a session turn by turn: prompts, tool calls, tokens in and out, cost per turn."
  }, /*#__PURE__*/React.createElement("div", {
    style: mono
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "turn 12/38"), " \xB7 user \u2192 assistant"), /*#__PURE__*/React.createElement("div", null, "tools: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-primary)'
    }
  }, "Edit, Bash"), " \xB7 14.2K in / 1.8K out"), /*#__PURE__*/React.createElement("div", null, "cost this turn: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "$0.21"), " \xB7 cumulative: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "$2.07")))), /*#__PURE__*/React.createElement(Row, {
    command: "aidash score --last",
    comment: "0\u2013100 efficiency, with the math shown",
    title: "score",
    desc: "Four weighted metrics, one number. Compare sessions, agents, or your own habits over time."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(ScoreMeter, {
    score: 52,
    label: "session e511961b",
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...mono,
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, "prompt ratio\xA0\xA0\xA0\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-primary)'
    }
  }, "0.79"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-warning)'
    }
  }, "73")), /*#__PURE__*/React.createElement("div", null, "tool efficiency\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-primary)'
    }
  }, "0.12"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-error)'
    }
  }, "\xA06")), /*#__PURE__*/React.createElement("div", null, "token density\xA0\xA0\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-primary)'
    }
  }, "765"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-warning)'
    }
  }, "74"))))), /*#__PURE__*/React.createElement(Row, {
    command: "aidash rates",
    comment: "current model pricing, cached locally",
    title: "rates",
    desc: "The pricing table aidash computes against. Updated from public price lists; works offline once cached."
  }, /*#__PURE__*/React.createElement("div", {
    style: mono
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "MODEL"), "\xA0\xA0\xA0\xA0\xA0\xA0\xA0\xA0\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "IN / OUT 1M"), "\xA0\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "CACHE%")), /*#__PURE__*/React.createElement("div", null, "claude-opus-4-8\xA0\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "$3.00 / $15.00"), "\xA0\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-purple-light)'
    }
  }, "95.6%")), /*#__PURE__*/React.createElement("div", null, "claude-sonnet-4-6\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "$3.00 / $15.00"), "\xA0\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-purple-light)'
    }
  }, "95.7%")))), /*#__PURE__*/React.createElement(Row, {
    command: "aidash search \"auth\"",
    comment: "full-text search across every session",
    title: "search",
    desc: "Find that session where it finally worked \u2014 or where it broke. Searches prompts and outputs across all agents."
  }, /*#__PURE__*/React.createElement("div", {
    style: mono
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "1 result"), " for \"auth\""), /*#__PURE__*/React.createElement("div", null, "3812a027 ", /*#__PURE__*/React.createElement(Badge, null, "claude_code"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "05-23"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "pricing-page-analysis")), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--color-text-muted)'
    }
  }, "\u201C\u2026Failed to clone marketplace repo: SSH ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-warning)'
    }
  }, "auth"), "\u2026\u201D"))));
}
Object.assign(window, {
  LandingCommands
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Commands.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Dashboard.jsx
try { (() => {
// aidash landing — Section: "Two surfaces, one dataset"
// Recreates the real CLI cost dashboard (green) and the aidash-ui live dashboard (purple).
function LandingDashboard() {
  const {
    TerminalWindow
  } = window.AidashDesignSystem_909875;
  const mono = {
    fontFamily: 'var(--font-mono)'
  };

  // ── aidash (CLI) — Cost Dashboard, recreated from `aidash cost` ──────────
  const cliRows = [{
    date: '2026-06-11',
    proj: 'aidash-cli',
    model: 'sonnet-4-6',
    in: '40',
    out: '21.4K',
    cost: '$1.2413'
  }, {
    date: '2026-06-08',
    proj: 'aidash-cli',
    model: 'sonnet-4-6',
    in: '16.2K',
    out: '360.3K',
    cost: '$30.5104'
  }, {
    date: '2026-06-06',
    proj: 'pricing-page-analysis',
    model: 'sonnet-4-6',
    in: '34',
    out: '7.2K',
    cost: '$0.5774'
  }, {
    date: '2026-06-06',
    proj: 'aidash-cli',
    model: 'opus-4-8',
    in: '101.4K',
    out: '108.7K',
    cost: '$4.4426'
  }, {
    date: '2026-06-06',
    proj: 'aidash-cli',
    model: 'opus-4-8',
    in: '94.1K',
    out: '574.6K',
    cost: '$27.8288'
  }, {
    date: '2026-05-28',
    proj: 'code',
    model: 'opus-4-7',
    in: '180',
    out: '27.9K',
    cost: '$2.8957'
  }, {
    date: '2026-05-26',
    proj: 'pricing-page-analysis',
    model: 'opus-4-7',
    in: '53.5K',
    out: '134.8K',
    cost: '$4.3817'
  }, {
    date: '2026-05-25',
    proj: 'pricing-page-analysis',
    model: 'opus-4-7',
    in: '358',
    out: '409.4K',
    cost: '$21.2455'
  }];
  const th = {
    padding: '5px 12px',
    textAlign: 'left',
    color: 'var(--color-text-primary)',
    fontWeight: 600,
    fontSize: 12,
    borderBottom: '1px solid var(--color-border-strong)',
    whiteSpace: 'nowrap'
  };
  const thR = {
    ...th,
    textAlign: 'right'
  };
  const td = {
    padding: '4px 12px',
    whiteSpace: 'nowrap',
    fontSize: 12.5
  };
  const tdR = {
    ...td,
    textAlign: 'right'
  };
  const CliDashboard = () => /*#__PURE__*/React.createElement("table", {
    style: {
      ...mono,
      borderCollapse: 'collapse',
      width: '100%',
      color: 'var(--color-text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Date"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Agent"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Project"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Model"), /*#__PURE__*/React.createElement("th", {
    style: thR
  }, "Input"), /*#__PURE__*/React.createElement("th", {
    style: thR
  }, "Output"), /*#__PURE__*/React.createElement("th", {
    style: thR
  }, "Cost"))), /*#__PURE__*/React.createElement("tbody", null, cliRows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderBottom: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...td,
      color: 'var(--color-text-secondary)'
    }
  }, r.date), /*#__PURE__*/React.createElement("td", {
    style: {
      ...td,
      color: 'var(--color-text-muted)'
    }
  }, "claude_code"), /*#__PURE__*/React.createElement("td", {
    style: {
      ...td,
      color: 'var(--color-brand-light)'
    }
  }, r.proj), /*#__PURE__*/React.createElement("td", {
    style: {
      ...td,
      color: 'var(--color-text-muted)'
    }
  }, r.model), /*#__PURE__*/React.createElement("td", {
    style: tdR
  }, r.in), /*#__PURE__*/React.createElement("td", {
    style: tdR
  }, r.out), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdR,
      color: 'var(--color-cost)',
      fontWeight: 500
    }
  }, r.cost)))), /*#__PURE__*/React.createElement("tfoot", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    style: {
      ...td,
      color: 'var(--color-brand-light)',
      fontWeight: 600,
      paddingTop: 10
    },
    colSpan: 4
  }, "38 sessions"), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdR,
      color: 'var(--color-text-primary)',
      fontWeight: 600,
      paddingTop: 10
    }
  }, "322.1K"), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdR,
      color: 'var(--color-text-primary)',
      fontWeight: 600,
      paddingTop: 10
    }
  }, "3.3M"), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdR,
      color: 'var(--color-brand-deep)',
      fontWeight: 700,
      paddingTop: 10
    }
  }, "$192.8822"))));

  // ── aidash-ui — Cost view, recreated from `aidash-ui cost` ───────────────
  const heat = [{
    day: '6/5',
    v: 0,
    disp: '$0'
  }, {
    day: '6/6',
    v: 4.44,
    disp: '$4.44'
  }, {
    day: '6/7',
    v: 0,
    disp: '$0'
  }, {
    day: '6/8',
    v: 30.51,
    disp: '$30.51'
  }, {
    day: '6/9',
    v: 0,
    disp: '$0'
  }, {
    day: '6/10',
    v: 1.24,
    disp: '$1.24'
  }, {
    day: '6/11',
    v: 1.35,
    disp: '$1.35'
  }];
  const heatMax = Math.max(...heat.map(h => h.v), 1);
  const trend = [{
    label: 'W20',
    value: 42,
    display: '42'
  }, {
    label: 'W21',
    value: 58,
    display: '58'
  }, {
    label: 'W22',
    value: 66,
    display: '66'
  }, {
    label: 'W23',
    value: 60,
    display: '60'
  }, {
    label: 'W24',
    value: 42,
    display: '42'
  }];
  const UiDashboard = () => /*#__PURE__*/React.createElement("div", {
    style: mono
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: 'var(--color-text-primary)',
      fontSize: 14
    }
  }, "Cost \u2014 all"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--color-text-muted)',
      fontSize: 12.5,
      marginBottom: 12
    }
  }, "38 sessions \xB7 329.4M tokens \xB7 ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-primary)',
      fontWeight: 600
    }
  }, "$192.99")), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      padding: '3px 12px',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid var(--color-purple-mid)',
      color: 'var(--color-purple-light)',
      fontSize: 12,
      marginBottom: 16,
      whiteSpace: 'nowrap'
    }
  }, "Claude Code"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--color-purple-light)',
      fontWeight: 700,
      fontSize: 12.5,
      marginBottom: 6
    }
  }, "7-day spending"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3,
      marginBottom: 18
    }
  }, heat.map(h => {
    const frac = h.v / heatMax;
    return /*#__PURE__*/React.createElement("div", {
      key: h.day,
      style: {
        display: 'grid',
        gridTemplateColumns: '34px 1fr 56px',
        gap: 10,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--color-text-secondary)',
        fontSize: 12
      }
    }, h.day), /*#__PURE__*/React.createElement("span", {
      style: {
        height: 16,
        borderRadius: 3,
        background: `linear-gradient(90deg, rgba(124,58,237,${0.18 + frac * 0.5}) 0%, rgba(139,92,246,${0.10 + frac * 0.82}) 100%)`,
        outline: '1px solid rgba(139,92,246,0.18)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--color-text-muted)',
        fontSize: 12,
        textAlign: 'right'
      }
    }, h.disp));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--color-purple-light)',
      fontWeight: 700,
      fontSize: 12.5,
      marginBottom: 6
    }
  }, "Score trend (last 8 weeks)"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, trend.map(t => {
    const purple = ['var(--color-purple-faint)', 'var(--color-purple-light)', 'var(--color-purple-mid)', 'var(--color-purple-deep)'];
    const frac = t.value / 100;
    const chars = Math.max(1, Math.round(frac * 26));
    const color = purple[Math.min(3, Math.floor(frac * 4))];
    return /*#__PURE__*/React.createElement("div", {
      key: t.label,
      style: {
        display: 'grid',
        gridTemplateColumns: '52px 1fr 32px',
        gap: 10,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--color-text-muted)',
        fontSize: 12
      }
    }, t.label), /*#__PURE__*/React.createElement("span", {
      style: {
        color,
        letterSpacing: '-1px',
        whiteSpace: 'nowrap',
        overflow: 'hidden'
      }
    }, '\u2588'.repeat(chars)), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--color-text-secondary)',
        fontSize: 12,
        textAlign: 'right'
      }
    }, t.display));
  })));

  // ── aidash-ui rates --compare ────────────────────────────────────────────
  const cmpHead = ['Agent', 'Sessions', 'Actual', 'Claude', 'Gemini', 'Codex', 'Cheapest'];
  const cmpRows = [['Claude Code', '38', '$192.99', '$192.99', '$132.41', '$848.68', 'Gemini'], ['Gemini CLI', '12', '$41.20', '$58.90', '$41.20', '$190.44', 'Gemini'], ['Codex', '6', '$22.10', '$19.80', '$14.60', '$22.10', 'Gemini']];
  const sectionTitle = {
    font: 'var(--text-h1)',
    letterSpacing: 'var(--tracking-h1)',
    color: 'var(--color-text-primary)',
    margin: 0
  };
  const surfaceLabel = color => ({
    ...mono,
    fontSize: 11,
    letterSpacing: '0.08em',
    color,
    marginBottom: 10,
    textTransform: 'uppercase'
  });
  return /*#__PURE__*/React.createElement("section", {
    id: "surfaces",
    style: {
      borderTop: '1px solid var(--color-border)',
      background: 'var(--color-bg-surface)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: 'var(--space-16) var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: sectionTitle
  }, "Two surfaces. ", /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--gradient-brand)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent'
    }
  }, "One dataset.")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--color-text-secondary)',
      maxWidth: '60ch',
      margin: 'var(--space-3) 0 var(--space-8)'
    }
  }, "The ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      color: 'var(--color-brand-light)'
    }
  }, "aidash"), " CLI prints straight to your terminal.", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      color: 'var(--color-purple-light)'
    }
  }, "aidash-ui"), " renders the same local sessions as a live dashboard. Same numbers, two readings."), /*#__PURE__*/React.createElement("div", {
    className: "surfaces-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: '1.15fr 1fr',
      gap: 'var(--space-6)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: surfaceLabel('var(--color-brand-light)')
  }, "aidash \xB7 the CLI \xB7 green"), /*#__PURE__*/React.createElement(TerminalWindow, {
    title: "aidash \u2014 cost"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--color-text-muted)',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      userSelect: 'none'
    }
  }, "$ "), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "aidash"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-primary)'
    }
  }, " cost")), /*#__PURE__*/React.createElement(CliDashboard, null))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: surfaceLabel('var(--color-purple-light)')
  }, "aidash-ui \xB7 the live UI \xB7 purple"), /*#__PURE__*/React.createElement(TerminalWindow, {
    title: "aidash-ui \u2014 cost"
  }, /*#__PURE__*/React.createElement(UiDashboard, null)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: surfaceLabel('var(--color-purple-light)')
  }, "aidash-ui rates --compare \xB7 what each agent would cost elsewhere"), /*#__PURE__*/React.createElement(TerminalWindow, {
    title: "aidash-ui \u2014 rates --compare"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...mono,
      fontWeight: 700,
      color: 'var(--color-purple-light)',
      fontSize: 13,
      marginBottom: 12
    }
  }, "Rates \u2014 compare \u2014 all"), /*#__PURE__*/React.createElement("table", {
    style: {
      ...mono,
      borderCollapse: 'collapse',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, cmpHead.map((h, i) => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      padding: '5px 14px',
      textAlign: i === 0 ? 'left' : 'right',
      color: 'var(--color-purple-light)',
      fontWeight: 700,
      fontSize: 12,
      borderBottom: '1px solid var(--color-border-strong)',
      whiteSpace: 'nowrap'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, cmpRows.map((row, ri) => /*#__PURE__*/React.createElement("tr", {
    key: ri,
    style: {
      borderBottom: '1px solid var(--color-border)'
    }
  }, row.map((cell, ci) => {
    const isAgent = ci === 0;
    const isActual = ci === 2;
    const isCheapest = ci === cmpHead.length - 1;
    let color = 'var(--color-text-secondary)';
    if (isAgent) color = 'var(--color-text-primary)';
    if (isActual) color = 'var(--color-cost)';
    if (isCheapest) color = 'var(--color-purple-light)';
    return /*#__PURE__*/React.createElement("td", {
      key: ci,
      style: {
        padding: '6px 14px',
        textAlign: isAgent ? 'left' : 'right',
        color,
        fontWeight: isActual || isCheapest ? 600 : 400,
        fontSize: 12.5,
        whiteSpace: 'nowrap'
      }
    }, cell);
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...mono,
      fontSize: 12,
      color: 'var(--color-text-muted)',
      marginTop: 12
    }
  }, "actual vs. the same sessions repriced against each provider \xB7 cheapest column is advisory only")))));
}
Object.assign(window, {
  LandingDashboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Dashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Hero.jsx
try { (() => {
// aidash landing — top nav + hero (poster-style: data in the hero itself)
function LandingNav() {
  const {
    Button
  } = window.AidashDesignSystem_909875;
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-6)',
      padding: 'var(--space-4) var(--space-8)',
      borderBottom: '1px solid var(--color-border)',
      position: 'sticky',
      top: 0,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(12px)',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    width: "22",
    height: "22",
    alt: ""
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 800,
      fontSize: 18,
      letterSpacing: '-0.03em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-deep)'
    }
  }, "ai"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-purple-light)'
    }
  }, "dash"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "nav-links",
    style: {
      display: 'flex',
      gap: 'var(--space-6)'
    }
  }, [['Commands', '#commands'], ['Surfaces', '#surfaces'], ['How it works', '#architecture'], ['Scoring', '#scoring']].map(([t, h]) => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: h,
    style: {
      color: 'var(--color-text-secondary)',
      textDecoration: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: 14
    }
  }, t))), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    mono: true
  }, "GitHub \u2197"));
}
function LandingHero() {
  const {
    Button,
    TerminalWindow,
    CostTable,
    SparklineBar
  } = window.AidashDesignSystem_909875;
  const rows = [{
    date: '2026-06-08',
    agent: 'claude-code',
    input: '2.1M',
    output: '512K',
    cache: '11.4M',
    cost: '$12.40'
  }, {
    date: '2026-06-09',
    agent: 'claude-code',
    input: '1.6M',
    output: '407K',
    cache: '9.8M',
    cost: '$10.07'
  }, {
    date: '2026-06-09',
    agent: 'gemini-cli',
    input: '410K',
    output: '96K',
    cache: '—',
    cost: '$1.12'
  }, {
    date: '2026-06-10',
    agent: 'claude-code',
    input: '1.2M',
    output: '340K',
    cache: '8.1M',
    cost: '$8.41'
  }, {
    date: '2026-06-10',
    agent: 'codex',
    input: '233K',
    output: '61K',
    cache: '1.0M',
    cost: '$0.87'
  }];
  const spark = [{
    label: '06-06',
    value: 2.14,
    display: '$2.14'
  }, {
    label: '06-07',
    value: 4.88,
    display: '$4.88'
  }, {
    label: '06-08',
    value: 12.40,
    display: '$12.40'
  }, {
    label: '06-09',
    value: 11.19,
    display: '$11.19'
  }, {
    label: '06-10',
    value: 9.28,
    display: '$9.28'
  }];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: '-60px',
      bottom: '-80px',
      width: 560,
      height: 560,
      opacity: 0.05,
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "hero-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(380px, 1.05fr) minmax(420px, 1fr)',
      gap: 'var(--space-12)',
      alignItems: 'center',
      maxWidth: 1280,
      margin: '0 auto',
      padding: 'var(--space-24) var(--space-8) var(--space-16)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 800,
      letterSpacing: 'var(--tracking-hero)',
      fontSize: 'clamp(40px, 5vw, 72px)',
      lineHeight: 1.05,
      color: 'var(--color-text-primary)',
      margin: 0
    }
  }, "Know what your AI coding stack is", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--gradient-brand)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent'
    }
  }, "costing you.")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      fontSize: 17,
      color: 'var(--color-text-secondary)',
      maxWidth: '46ch',
      margin: 'var(--space-6) 0 var(--space-8)'
    }
  }, "Track usage, costs, and efficiency across Claude Code, Gemini CLI, and OpenAI Codex. No API keys. No config. Just your terminal."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    mono: true,
    size: "lg"
  }, "pip install aidash"), /*#__PURE__*/React.createElement(Button, {
    mono: true,
    size: "lg",
    variant: "secondary"
  }, "npm install -g aidash-ui")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--color-text-muted)',
      marginTop: 'var(--space-4)'
    }
  }, "local \xB7 read-only \xB7 no API keys required \xB7 ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-purple-light)'
    }
  }, "aidash-ui"), " for the live dashboard")), /*#__PURE__*/React.createElement(TerminalWindow, {
    title: "aidash \u2014 cost"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--color-text-muted)',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      userSelect: 'none'
    }
  }, "$ "), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-light)'
    }
  }, "aidash"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-text-primary)'
    }
  }, " cost"), /*#__PURE__*/React.createElement("span", null, " --week")), /*#__PURE__*/React.createElement(CostTable, {
    rows: rows
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(SparklineBar, {
    rows: spark,
    maxChars: 28
  })))));
}
Object.assign(window, {
  LandingNav,
  LandingHero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Scoring.jsx
try { (() => {
// aidash landing — Section 4: Scoring methodology + Section 5: Install + footer
function LandingScoring() {
  const {
    ScoreMeter
  } = window.AidashDesignSystem_909875;
  const metrics = [{
    name: 'Prompt-to-completion ratio',
    weight: 30,
    desc: 'Bad: ten prompts to land one change. Good: one prompt, one diff, done.'
  }, {
    name: 'Tool call efficiency',
    weight: 25,
    desc: 'Bad: the agent rereads the same file six times. Good: each call advances the task.'
  }, {
    name: 'Token density',
    weight: 25,
    desc: 'Bad: bloated context resent every turn. Good: lean turns, cached where possible.'
  }, {
    name: 'Session focus',
    weight: 20,
    desc: 'Bad: one session wanders across four tasks. Good: one task, opened and closed.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "scoring",
    style: {
      borderTop: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "score-grid",
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: 'var(--space-16) var(--space-8)',
      display: 'grid',
      gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1.4fr)',
      gap: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: 'var(--tracking-h1)',
      color: 'var(--color-text-primary)',
      margin: 0
    }
  }, "The score shows its math."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--color-text-secondary)',
      margin: 'var(--space-3) 0 var(--space-8)',
      maxWidth: '40ch'
    }
  }, "Every session gets a 0\u2013100 efficiency score from four weighted metrics. No black box \u2014 run", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      color: 'var(--color-purple-light)'
    }
  }, " aidash score --last"), " and check the arithmetic yourself."), /*#__PURE__*/React.createElement(ScoreMeter, {
    score: 52,
    size: "lg",
    label: "session e511961b \xB7 room for improvement"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)',
      justifyContent: 'center'
    }
  }, metrics.map(m => /*#__PURE__*/React.createElement("div", {
    key: m.name
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-h3)',
      letterSpacing: 'var(--tracking-h3)',
      color: 'var(--color-text-primary)'
    }
  }, m.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--color-brand-light)'
    }
  }, m.weight, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--color-bg-card)',
      overflow: 'hidden',
      marginBottom: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${m.weight / 30 * 100}%`,
      height: '100%',
      background: 'var(--color-brand-deep)'
    }
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-small)',
      color: 'var(--color-text-muted)',
      margin: 0
    }
  }, m.desc))))));
}
function LandingInstall() {
  const {
    CommandBlock
  } = window.AidashDesignSystem_909875;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      borderTop: '1px solid var(--color-border)',
      background: 'var(--color-bg-surface)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 880,
      margin: '0 auto',
      padding: 'var(--space-16) var(--space-8)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: 'var(--tracking-h1)',
      color: 'var(--color-text-primary)',
      margin: '0 0 var(--space-8)'
    }
  }, "Install in one line."), /*#__PURE__*/React.createElement("div", {
    className: "install-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-4)',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CommandBlock, {
    command: "pip install aidash"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-small)',
      color: 'var(--color-text-muted)',
      margin: 'var(--space-2) 0 0'
    }
  }, "The CLI \u2014 cost, replay, score, rates, search.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CommandBlock, {
    command: "npm install -g aidash-ui"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-small)',
      color: 'var(--color-text-muted)',
      margin: 'var(--space-2) 0 0'
    }
  }, "The terminal UI \u2014 same data, live dashboard in your terminal."))), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      color: 'var(--color-text-secondary)',
      textDecoration: 'none',
      borderBottom: '1px solid var(--color-border-strong)'
    }
  }, "github.com/aidash/aidash \u2197"))), /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--color-border)',
      padding: 'var(--space-6) var(--space-8)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    width: "16",
    height: "16",
    alt: ""
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--color-text-muted)'
    }
  }, "aidash \u2014 local, read-only, no API keys. MIT license.")));
}
Object.assign(window, {
  LandingScoring,
  LandingInstall
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Scoring.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CommandBlock = __ds_scope.CommandBlock;

__ds_ns.CostTable = __ds_scope.CostTable;

__ds_ns.ScoreMeter = __ds_scope.ScoreMeter;

__ds_ns.SparklineBar = __ds_scope.SparklineBar;

__ds_ns.TerminalWindow = __ds_scope.TerminalWindow;

})();
