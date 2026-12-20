### When to use

Use it for quotas, budgets, uploads and onboarding progress. Switch `variant` to warn as a limit gets close.

### Usage

`value` and `max` (default 100) set the fill. `variant` is `default`, `neutral`, `warning`, `error` or `success`. `label` shows text to the right, and `showAnimation` animates width changes.

```tsx
<ProgressBar value={86} variant="warning" label="86%" />
```
