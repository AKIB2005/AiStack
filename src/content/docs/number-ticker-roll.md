### When to use

- Digits roll to the new value whenever the number changes.

### Usage

```tsx
import Ticker from "@/components/ui/number-ticker-roll";

export function Example() {
  return (
    <Ticker
      value="456.78"
      delay={250}
      className="text-4xl md:text-7xl font-black"
    />
  );
}
```
