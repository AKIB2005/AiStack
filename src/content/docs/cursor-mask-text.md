### When to use

- A circular cursor mask that reveals hidden text wherever you move.

### Usage

```tsx
import MaskText from "@/components/ui/cursor-mask-text";

export function Example() {
  return (
    <MaskText
      className="h-80"
      revealText="I find joy in PHP."
      originalText={<p>I am a Javascript developer.</p>}
    />
  );
}
```
