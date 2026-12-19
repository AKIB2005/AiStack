### When to use

- An icon surrounded by ripples that pulse outward, for alerts and live states.

### Usage

```tsx
import { Mic } from "lucide-react";
import IconRipple from "@/components/ui/icon-ripple";

export function Example() {
  return (
    <IconRipple
      icon={Mic}
      iconSize={24}
      iconColor="var(--muted-foreground)"
      borderColor="var(--border)"
      inset="10px"
    />
  );
}
```
