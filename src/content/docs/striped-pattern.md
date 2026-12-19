Diagonal SVG stripes that fill their container, styled with text color.

### When to use

- Placeholder or disabled areas
- Section backgrounds and dividers

### Usage

```tsx
import { StripedPattern } from "@/components/ui/striped-pattern"
```

```tsx
<div className="relative h-[500px] w-full overflow-hidden">
  <StripedPattern />
</div>
```

### Props

#### StripedPattern

| Prop        | Type                  | Default  | Description           |
| ----------- | --------------------- | -------- | --------------------- |
| `width`     | `number`              | `10`     | Width of the pattern  |
| `height`    | `number`              | `10`     | Height of the pattern |
| `direction` | `"left"` \| `"right"` | `"left"` | Line direction        |
