Reveals list items one by one with a spring, like notifications arriving.

### When to use

- Activity feeds and notification showcases
- Landing page sections that show events happening

### Usage

```tsx
import { AnimatedList } from "@/components/ui/animated-list"
```

```tsx
<AnimatedList>
  <p>Item 1</p>
  <p>Item 2</p>
  <p>Item 3</p>
</AnimatedList>
```

### Props

#### Animated List

| Prop        | Type     | Default | Description                       |
| ----------- | -------- | ------- | --------------------------------- |
| `className` | `string` | `-`     | The class name for the component  |
| `delay`     | `number` | `1000`  | The delay between each item in ms |
