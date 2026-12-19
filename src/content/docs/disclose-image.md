### When to use

- Reveals an image with a sliding, door-like effect.

### Usage

```tsx
import DiscloseImage from "@/components/ui/disclose-image";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return (
    <DiscloseImage
      src={scene(0)}
      alt="Illustrated landscape"
      doorClassName="bg-yellow-200"
      vertical={false}
    />
  );
}
```
