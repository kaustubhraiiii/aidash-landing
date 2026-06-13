Pill-shaped button; primary CTAs are brand green with dark-green text, and install-command CTAs use a monospace label.

```jsx
<Button mono>pip install aidash</Button>
<Button variant="secondary" mono>npm install -g aidash-ui</Button>
<Button variant="ghost">View on GitHub</Button>
```

Variants: `primary` (green fill, the only loud element on a page), `secondary` (hairline outline, muted text), `ghost` (text-only). Sizes `sm | md | lg` (32/44/52px). Hover lightens primary one ramp step (`brand-mid`); press nudges down 1px. Set `mono` whenever the label is a command or number.
