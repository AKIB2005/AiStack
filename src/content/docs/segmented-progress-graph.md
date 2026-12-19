### When to use

- A progress graph for widgets and presentations, drawn as stacked segments.

### Usage

```tsx
import Progress from "@/components/ui/segmented-progress-graph";

export function Example() {
  return (
    <div className="group/progress w-96 rounded-4xl [corner-shape:squircle] bg-card p-4 text-card-foreground shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_1px_1px_rgb(0_0_0/0.03),0_4px_8px_-2px_rgb(0_0_0/0.05),0_16px_32px_-12px_rgb(0_0_0/0.12)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.08),inset_0_1px_0_rgb(255_255_255/0.08),0_16px_32px_-12px_rgb(0_0_0/0.6)] dark:bg-foreground/[0.06]">
      <div className="flex items-baseline justify-between">
        <p className="text-[13px] text-muted-foreground">Progress</p>
        <p className="text-[22px] font-semibold leading-tight tabular-nums">
          {30}%
        </p>
      </div>
      <div className="mt-3 h-3">
        <Progress progress={30} />
      </div>
    </div>
  );
}
```
