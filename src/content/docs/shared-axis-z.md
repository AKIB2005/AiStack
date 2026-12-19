### When to use

- A scale-based shared-axis transition for focus shifts and a sense of depth.

### Usage

```tsx
import SharedAxisZ from "@/components/ui/shared-axis-z";

export function Example() {
  return (
    <SharedAxisZ
      speed={0.72}
      holdMs={550}
      gapMs={320}
      className="h-80 w-[32rem] max-w-full rounded-lg border border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 [&_.text-animation-stage]:p-6 [&_.text-animation-stage]:text-[2rem] [&_.text-animation-stage]:font-medium [&_.text-animation-stage]:leading-[1.1] [&_.text-animation-stage]:[perspective:900px] [&_.text-animation-title]:text-center [&_.text-animation-title]:tracking-tight [&_.text-animation-title]:text-balance [&_.text-animation-kinetic-word]:text-center [&_.text-animation-kinetic-word]:tracking-tight"
    />
  );
}
```
