### When to use

- Tab content, step-by-step flows and pricing toggles

### Usage

```tsx
import { TransitionPanel } from "@/components/ui/transition-panel";

<TransitionPanel activeIndex={tab} variants={{ enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } }}>
  <div>Overview</div>
  <div>Setup</div>
</TransitionPanel>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| activeIndex | `number` |  | Required. Visible panel |
| children | `ReactNode[]` |  | Required. Panels |
| variants | `{ enter; center; exit }` |  | Panel animation |
| transition | `Transition` |  | Timing |
