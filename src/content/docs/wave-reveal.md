### When to use

- Reveals letters or words one by one in a wave, with optional blur.

### Usage

```tsx
import WaveReveal from "@/components/ui/wave-reveal";

export function Example() {
  return (
    <WaveReveal
      text="Hello World"
      direction="down"
      mode="letter"
      duration="1000ms"
      delay={0}
      blur
      className="text-foreground"
    />
  );
}
```
