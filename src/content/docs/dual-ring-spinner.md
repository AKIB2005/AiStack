### When to use

- A simple spinning ring for loading states.

### Usage

```tsx
import Spinner from "@/components/ui/dual-ring-spinner";

export function Example() {
  return (
    <Spinner
      className="bg-linear-to-bl from-foreground to-accent"
      outerSize="h-8 w-8"
      childSize="h-6 w-6"
    />
  );
}
```
