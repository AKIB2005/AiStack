### When to use

- A grid of cells that light up and fade as the pointer moves across them.

### Usage

```tsx
import InteractiveGrid from "@/components/ui/interactive-grid-background";

export function Example() {
  return (
    <InteractiveGrid>
      <div className="pointer-events-none flex max-w-sm flex-col items-center justify-center py-24 text-center text-zinc-800 dark:text-zinc-100">
        <h1 className="text-4xl font-bold">Hello there!</h1>
        <p className="text-balance text-base">
          Click any square to send a ripple across the grid.
        </p>
      </div>
    </InteractiveGrid>
  );
}
```
