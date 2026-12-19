### When to use

- Grids, feature lists and galleries that should cascade into view
- Quick entrance motion without writing variants (preset)

### Usage

```tsx
import { AnimatedGroup } from "@/components/ui/animated-group";

<AnimatedGroup preset="scale" className="grid grid-cols-3 gap-3">
  <Card /> <Card /> <Card />
</AnimatedGroup>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| preset | `'fade' \| 'slide' \| 'scale' \| 'blur' \| 'blur-slide' \| 'zoom' \| 'flip' \| 'bounce'` |  | Built-in item animation |
| variants | `{ container?: Variants; item?: Variants }` |  | Custom variants instead of a preset |
| as | `ElementType` | `'div'` | Container element |
| asChild | `ElementType` | `'div'` | Element wrapping each child |
