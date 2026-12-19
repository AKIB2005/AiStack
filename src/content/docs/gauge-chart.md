### When to use

- A gauge-style ring with a gap at the bottom that fills to a value.

### Usage

```tsx
import GaugeChart from "@/components/ui/gauge-chart";

export function Example() {
  return (
    <div className="rounded-4xl [corner-shape:squircle] bg-card p-4 text-card-foreground shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_1px_1px_rgb(0_0_0/0.03),0_4px_8px_-2px_rgb(0_0_0/0.05),0_16px_32px_-12px_rgb(0_0_0/0.12)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.08),inset_0_1px_0_rgb(255_255_255/0.08),0_16px_32px_-12px_rgb(0_0_0/0.6)] dark:bg-foreground/[0.06]">
      <GaugeChart
        gap={100}
        progress={70}
        size={174}
        progressWidth={10}
        circleWidth={10}
        rounded
        showValue
      />
    </div>
  );
}
```
