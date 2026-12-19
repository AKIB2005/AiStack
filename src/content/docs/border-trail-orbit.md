### When to use

- Loading cards and skeletons that need a little life
- Drawing attention to one card or input

### Usage

```tsx
import { BorderTrail } from "@/components/ui/border-trail-orbit";

<div className="relative h-40 w-72 rounded-md border">
  <BorderTrail size={80} />
</div>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| size | `number` | `60` | Trail size in px |
| transition | `Transition` |  | Loop timing; defaults to a 5s linear repeat |
| style | `CSSProperties` |  | Use boxShadow to add glow |
| className | `string` |  | Classes for the trail |
| onAnimationComplete | `() => void` |  | Called when a non-repeating run ends |
