Monospace cost table with muted uppercase headers, alternating row shading, and the cost column in brand green.

```jsx
<CostTable rows={[
  { date: '2026-06-10', agent: 'claude-code', input: '1.2M', output: '340K', cache: '8.1M', cost: '$8.41' },
  { date: '2026-06-10', agent: 'gemini-cli', input: '410K', output: '96K', cache: '—', cost: '$1.12' },
]} />
```

Pass token counts and costs preformatted (`1.2M`, `$8.41`). `showTotal` (default true) sums the cost column into a TOTAL footer. Belongs inside a `TerminalWindow`.
