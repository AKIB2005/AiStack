### When to use

- Words arrive clean and leave upward with increasing blur, for airy text swaps.

### Usage

```tsx
import BlurOutUp from "@/components/ui/blur-out-up-text";

export function Example() {
  return (
    <BlurOutUp
      speed={0.72}
      holdMs={550}
      gapMs={320}
      className="h-80 w-[32rem] max-w-full rounded-lg border border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 [&_.text-animation-stage]:p-6 [&_.text-animation-stage]:text-[2rem] [&_.text-animation-stage]:font-medium [&_.text-animation-stage]:leading-[1.1] [&_.text-animation-stage]:[perspective:900px] [&_.text-animation-title]:text-center [&_.text-animation-title]:tracking-tight [&_.text-animation-title]:text-balance [&_.text-animation-kinetic-word]:text-center [&_.text-animation-kinetic-word]:tracking-tight"
    />
  );
}
```
