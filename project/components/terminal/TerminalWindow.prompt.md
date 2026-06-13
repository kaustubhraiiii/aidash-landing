macOS-style terminal window (traffic lights, mono title bar) — the canonical container for any aidash data view.

```jsx
<TerminalWindow title="aidash — cost">
  <CostTable rows={rows} />
  <SparklineBar rows={spark} />
</TerminalWindow>
```

Body is `bg-surface` with mono 14px content; chrome bar is `bg-elevated` with a hairline divider. Use one per mockup — don't nest. Title format: `aidash — <command>`.
