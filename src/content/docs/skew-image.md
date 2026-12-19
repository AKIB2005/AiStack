### When to use

- An image that skews in perspective when hovered.

### Usage

```tsx
import SkewImage from "@/components/ui/skew-image";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return <SkewImage src={scene(0)} alt="Illustrated landscape" />;
}
```
