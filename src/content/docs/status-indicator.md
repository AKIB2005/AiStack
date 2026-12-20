### When to use

Use it for service health, presence and connection state.

### Usage

`Status` takes `status`: `online`, `offline`, `maintenance` or `degraded`, which sets the color. Add `StatusIndicator` for the pinging dot and `StatusLabel`, which shows a default label unless you pass children.

```tsx
<Status status="degraded">
  <StatusIndicator />
  <StatusLabel />
</Status>
```
