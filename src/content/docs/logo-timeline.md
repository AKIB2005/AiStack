Logos drifting along horizontal timeline rows, pausing on hover.

### Usage

```tsx showLineNumbers
import {
  LogoTimeline,
  type LogoItem,
} from "@/components/ui/logo-timeline"
```

```tsx showLineNumbers
<LogoTimeline
  items={logos}
  height="h-[500px] sm:h-[600px]"
  iconSize={18}
  showRowSeparator={true}
/>
```

### Props

| Prop               | Type         | Default                    | Description                                                      |
| ------------------ | ------------ | -------------------------- | ---------------------------------------------------------------- |
| `items`            | `LogoItem[]` | `-`                        | Array of logo items to display on the timeline (required)        |
| `title`            | `string`     | `-`                        | Optional title text displayed in the center of the timeline      |
| `height`           | `string`     | `"h-[400px] sm:h-[800px]"` | Height of the timeline container (e.g., "h-[400px]", "h-screen") |
| `className`        | `string`     | `-`                        | Additional CSS classes for the container                         |
| `iconSize`         | `number`     | `16`                       | Size of icons in pixels                                          |
| `showRowSeparator` | `boolean`    | `true`                     | Whether to display separator lines between rows                  |
| `animateOnHover`   | `boolean`    | `false`                    | If true, animations only play when the component is hovered      |

### Notes

- **Animation Timing**: Use negative `animationDelay` values to stagger logo animations and create a natural flow. The delay determines when each logo starts its animation cycle.
- **Row Organization**: Logos are grouped by their `row` property. Each row can have multiple logos with different animation timings to create a seamless, infinite scrolling effect.
- **Icon Selection**: Icons must be valid keys from the `Icons` object exported from `@/components/icons`. Common icons include: `react`, `ts`, `tailwind`, `gitHub`, `discord`, `openai`, `v0`, `radix`, and more.
- **Animation Duration**: Longer durations create slower, more elegant animations. Typical values range from 30-65 seconds. Logos on the same row should use the same duration for synchronized movement.
- **Responsive Design**: The component is fully responsive and works well on mobile devices. Use Tailwind's responsive height utilities (e.g., `h-[400px] sm:h-[600px]`) for optimal viewing across screen sizes.
- **Performance**: The component uses CSS animations for smooth, performant scrolling without JavaScript overhead.
