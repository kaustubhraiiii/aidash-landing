Horizontal bar chart drawn with █ characters — bars colored across the green ramp by magnitude (lightest = lowest cost, deepest = highest).

```jsx
<SparklineBar rows={[
  { label: '06-09', value: 12.4, display: '$12.40' },
  { label: '06-10', value: 6.95, display: '$6.95' },
]} />
```

`value` drives both bar length (relative to the max) and ramp color; `display` is the formatted right-hand figure. Use inside `TerminalWindow` or as standalone decorative data-viz on the landing page.
