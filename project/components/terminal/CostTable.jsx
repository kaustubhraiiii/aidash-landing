import React from 'react';

/**
 * aidash CostTable — monospace data table: Date, Agent, Input, Output, Cache, Cost.
 * Muted headers, alternating row shading, cost column in brand green.
 */
export function CostTable({ rows = [], showTotal = true, style, ...rest }) {
  const cols = [
    { key: 'date', label: 'DATE', align: 'left' },
    { key: 'agent', label: 'AGENT', align: 'left' },
    { key: 'input', label: 'INPUT', align: 'right' },
    { key: 'output', label: 'OUTPUT', align: 'right' },
    { key: 'cache', label: 'CACHE', align: 'right' },
    { key: 'cost', label: 'COST', align: 'right' },
  ];

  const total = rows.reduce((sum, r) => {
    const n = parseFloat(String(r.cost).replace(/[^0-9.]/g, ''));
    return sum + (isNaN(n) ? 0 : n);
  }, 0);

  const cell = (align) => ({
    padding: '6px 12px',
    textAlign: align,
    whiteSpace: 'nowrap',
  });

  return (
    <table
      style={{
        borderCollapse: 'collapse',
        width: '100%',
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        color: 'var(--color-text-secondary)',
        ...style,
      }}
      {...rest}
    >
      <thead>
        <tr style={{ borderBottom: '1px solid var(--color-border-strong)' }}>
          {cols.map((c) => (
            <th
              key={c.key}
              style={{
                ...cell(c.align),
                color: 'var(--color-text-muted)',
                fontWeight: 500,
                fontSize: 11,
                letterSpacing: '0.06em',
              }}
            >
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr
            key={i}
            style={{
              background: i % 2 === 1 ? 'var(--color-bg-elevated)' : 'transparent',
              borderBottom: '1px solid var(--color-border)',
            }}
          >
            <td style={cell('left')}>{r.date}</td>
            <td style={cell('left')}>{r.agent}</td>
            <td style={cell('right')}>{r.input}</td>
            <td style={cell('right')}>{r.output}</td>
            <td style={cell('right')}>{r.cache}</td>
            <td style={{ ...cell('right'), color: 'var(--color-brand-light)', fontWeight: 500 }}>{r.cost}</td>
          </tr>
        ))}
      </tbody>
      {showTotal && rows.length > 0 && (
        <tfoot>
          <tr>
            <td colSpan={5} style={{ ...cell('right'), color: 'var(--color-text-muted)', fontSize: 11, letterSpacing: '0.06em' }}>
              TOTAL
            </td>
            <td style={{ ...cell('right'), color: 'var(--color-brand-deep)', fontWeight: 600 }}>
              ${total.toFixed(2)}
            </td>
          </tr>
        </tfoot>
      )}
    </table>
  );
}
