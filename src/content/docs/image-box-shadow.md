### When to use

- An image that casts a colored box shadow when hovered.

### Usage

```tsx
import ImageBoxShadow from "@/components/ui/image-box-shadow";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return (
    <ImageBoxShadow
      src={scene(0)}
      alt="Illustrated landscape"
      shadowSize="hover:shadow-lg"
      shadowColor="hover:shadow-green-400"
    />
  );
}
```
