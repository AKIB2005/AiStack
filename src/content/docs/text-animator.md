### When to use

- The engine behind the word and letter presets: splits text and runs enter, exit and swap specs.

### Usage

```tsx
import TextAnimator, {
  type TextAnimationSpec,
} from "@/components/ui/text-animator";

// A custom preset: letters drop in with a slight tilt and leave with a blur.
const SPEC: TextAnimationSpec = {
  id: "tilt-drop",
  target: "per-character",
  enter: {
    durationMs: 520,
    staggerMs: 22,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    from: { opacity: 0, yPx: -18, rotateDeg: -8 },
    to: { opacity: 1, yPx: 0, rotateDeg: 0 },
  },
  exit: {
    durationMs: 360,
    staggerMs: 14,
    easing: "cubic-bezier(0.64, 0, 0.78, 0)",
    from: { opacity: 1, blurPx: 0 },
    to: { opacity: 0, blurPx: 6, yPx: 10 },
  },
  swap: { mode: "sequential", microDelayMs: 30 },
};

export function Example() {
  return (
    <TextAnimator
      spec={SPEC}
      samples={[
        "Write your own preset.",
        "Enter, hold, exit.",
        "Per letter, word or line.",
      ]}
      className="h-80 w-[32rem] max-w-full rounded-lg border border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 [&_.text-animation-stage]:p-6 [&_.text-animation-stage]:text-[2rem] [&_.text-animation-stage]:font-medium [&_.text-animation-stage]:leading-[1.1] [&_.text-animation-stage]:[perspective:900px] [&_.text-animation-title]:text-center [&_.text-animation-title]:tracking-tight [&_.text-animation-title]:text-balance"
    />
  );
}
```
