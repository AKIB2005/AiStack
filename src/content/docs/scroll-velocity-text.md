Rows of text that scroll sideways and speed up with the page's scroll velocity.

### When to use

- Big typographic bands between sections
- Brand statements on landing pages

### Usage

```tsx
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-velocity-text"
```

```tsx
<ScrollVelocityContainer className="text-4xl font-bold md:text-7xl">
  <ScrollVelocityRow baseVelocity={20} direction={1}>
    Velocity Scroll
  </ScrollVelocityRow>
  <ScrollVelocityRow baseVelocity={20} direction={-1}>
    Velocity Scroll
  </ScrollVelocityRow>
</ScrollVelocityContainer>
```

### Props

#### ScrollVelocityContainer

| Prop        | Type        | Default | Description                                   |
| ----------- | ----------- | ------- | --------------------------------------------- |
| `className` | `string`    | `-`     | The class name to be applied to the component |
| `children`  | `ReactNode` | `-`     | Content to be animated                        |

#### ScrollVelocityRow

| Prop               | Type        | Default | Description                                        |
| ------------------ | ----------- | ------- | -------------------------------------------------- |
| `className`        | `string`    | `-`     | The class name to be applied to the row container  |
| `children`         | `ReactNode` | `-`     | Content to be duplicated and scrolled              |
| `baseVelocity`     | `number`    | `5`     | Base scroll velocity percentage of content width   |
| `direction`        | `1 \| -1`   | `1`     | Scroll direction (1 = left-to-right, -1 = reverse) |
| `scrollReactivity` | `boolean`   | `true`  | Toggles scroll interactivity                       |

### Performance

- Pauses updates when offscreen and when the tab is hidden.
- Respects user preference for reduced motion.
