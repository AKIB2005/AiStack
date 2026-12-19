### When to use

- Tab bars and segmented controls where the active pill should slide
- Hover highlights in menus and card grids (enableHover)

### Usage

```tsx
import { AnimatedBackground } from "@/components/ui/animated-background";

<AnimatedBackground defaultValue="Home" className="rounded-lg bg-muted">
  {["Home", "Profile", "Settings"].map((tab) => (
    <button key={tab} data-id={tab} type="button">{tab}</button>
  ))}
</AnimatedBackground>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactElement<{ 'data-id': string }>[]` |  | Items; each needs a unique data-id |
| defaultValue | `string` |  | Initially active data-id |
| onValueChange | `(id: string \| null) => void` |  | Called when the active item changes |
| enableHover | `boolean` | `false` | Follow the pointer instead of clicks |
| transition | `Transition` |  | Motion transition for the highlight |
| className | `string` |  | Classes for the moving highlight |
