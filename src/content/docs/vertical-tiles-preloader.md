### When to use

- A preloader of vertical tiles that slide away to reveal the section behind.

### Usage

```tsx
import VerticalTiles from "@/components/ui/vertical-tiles-preloader";

export function Example() {
  return (
    <VerticalTiles
      tileClassName="bg-linear-to-r from-zinc-100 to-zinc-300 dark:from-zinc-700 dark:to-zinc-900"
      minTileWidth={32}
      animationDuration={0.5}
      animationDelay={1}
      stagger={0.05}
    >
      <div className="flex h-full w-full items-center justify-center bg-zinc-100 p-24 dark:bg-zinc-800">
        <p className="text-[22px] font-semibold tracking-tight text-zinc-900 dark:text-white">
          Welcome to our amazing website!
        </p>
      </div>
    </VerticalTiles>
  );
}
```
