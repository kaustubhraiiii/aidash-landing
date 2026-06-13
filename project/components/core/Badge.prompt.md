Small pill label in 12px JetBrains Mono for agent names and good/ok/poor ratings.

```jsx
<Badge>claude-code</Badge>
<Badge variant="good">good</Badge>
<Badge variant="poor">poor</Badge>
```

`agent` is the neutral default (elevated bg, hairline border). Rating variants tint text + border at ~10% bg alpha — never solid fills. `terminal` (purple) is reserved for TUI-related labels only.
