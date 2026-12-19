### When to use

- Track daily water intake with a fill bar and one-tap top-ups.

### Usage

```tsx
import WaterTracker from "@/components/ui/water-tracker-widget";

export function Example() {
  return <WaterTracker dailyGoal={2000} defaultIntake={500} sipMl={250} />;
}
```

### How it works

`dailyGoal` and `sipMl` set the target and increment size. Use `defaultIntake` for an uncontrolled demo, or `intake` with `onIntakeChange` when your app owns hydration state. The right edge is a CSS height transition — no chart library — so the tile stays lightweight for bento grids.
