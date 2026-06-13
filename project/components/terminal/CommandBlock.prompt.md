Dark code block for a single CLI command — first token green, arguments white, flags muted, copy button on hover.

```jsx
<CommandBlock command="aidash cost --month --by-agent" comment="costs grouped by agent" />
```

Tokenization is automatic: token 0 is brand green, `-`/`--` flags are muted, everything else white. The `$` prompt is non-selectable so copy/paste stays clean.
