A theme switch that reveals the new theme with a View Transition clip-path wipe from the button.

### When to use

- Dark mode switches in headers
- Making theme changes feel deliberate

### Usage

```tsx
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
```

```tsx
<AnimatedThemeToggler />
```

Use `variant` to change the clip-path shape of the view transition (`circle`, `square`, `triangle`, `diamond`, `rectangle`, `hexagon`, or `star`):

```tsx
<AnimatedThemeToggler variant="star" />
```

Expand from the viewport center instead of the button with `fromCenter`:

```tsx
<AnimatedThemeToggler variant="hexagon" duration={600} fromCenter />
```

### Examples

The preview at the top of this page uses the default **circle** reveal. Below, each variant has its own isolated preview so you can test one shape at a time.

#### Square

#### Diamond

#### Rectangle

#### Hexagon

#### Triangle

#### Star

#### Next.js (next-themes)

Pass `theme` and `onThemeChange` to keep `useTheme()` subscribers in sync on toggle. When controlled, the component skips `localStorage` and lets the parent own persistence.

### Props

`AnimatedThemeToggler` also accepts all standard `button` props.

| Prop            | Type                                 | Default    | Description                                                                         |
| --------------- | ------------------------------------ | ---------- | ----------------------------------------------------------------------------------- |
| `className`     | `string`                             | —          | Additional classes for the button                                                   |
| `duration`      | `number`                             | `400`      | Duration of the theme transition animation in milliseconds                          |
| `variant`       | `TransitionVariant`                  | `"circle"` | Shape used for the view-transition clip-path reveal                                 |
| `fromCenter`    | `boolean`                            | `false`    | If true, the clip expands from the viewport center instead of the button            |
| `theme`         | `"light" \| "dark"`                  | —          | Controlled theme value. When set, the parent owns persistence (e.g. `next-themes`). |
| `onThemeChange` | `(theme: "light" \| "dark") => void` | —          | Called on toggle. Pair with `theme` for controlled usage.                           |

Export `TransitionVariant` from the same module when you need typed props or menus. When `prefers-reduced-motion: reduce` is enabled or the View Transitions API is unsupported, the theme toggles immediately without animation.
