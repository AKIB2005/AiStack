Items drop in one at a time at the top of a list, like a live notification feed.

### Usage

```tsx showLineNumbers
import { AnimatedList } from "@/components/ui/animated-list-stack"
```

#### Basic Usage

```tsx showLineNumbers
<div className="bg-background relative h-[400px] w-full overflow-hidden rounded-lg border">
  <AnimatedList>
    <div className="bg-card flex w-full max-w-[350px] items-center gap-4 rounded-2xl border p-4 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-sm font-medium text-white">
        A
      </div>
      <div className="flex flex-1 flex-col">
        <span className="text-sm font-medium">App</span>
        <span className="text-muted-foreground text-sm">
          Notification message
        </span>
      </div>
    </div>
  </AnimatedList>
</div>
```

### Props

| Prop                 | Type        | Default | Description                                       |
| -------------------- | ----------- | ------- | ------------------------------------------------- |
| `children`           | `ReactNode` | `-`     | The list items to animate                         |
| `className`          | `string`    | `-`     | Additional CSS classes for the container          |
| `stackGap`           | `number`    | `20`    | Vertical spacing between stacked items            |
| `columnGap`          | `number`    | `85`    | Horizontal spacing between column items           |
| `scaleFactor`        | `number`    | `0.05`  | Scale difference between stacked items            |
| `scrollDownDuration` | `number`    | `5`     | Duration for scrolling animation (seconds)        |
| `formationDuration`  | `number`    | `1`     | Duration for column formation animation (seconds) |

### Features

- **Continuous Loop**: Automatically cycles through all animation phases
- **Smooth Transitions**: Uses Framer Motion for fluid animations
- **Customizable Timing**: Control formation and scroll durations
- **Responsive Spacing**: Adjustable gaps and scaling factors
- **Performance Optimized**: Uses `AnimatePresence` for efficient rendering
