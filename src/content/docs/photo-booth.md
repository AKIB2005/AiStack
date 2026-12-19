### When to use

- A stack of photos that fan out and react when hovered.

### Usage

```tsx
import PhotoBooth from "@/components/ui/photo-booth";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return (
    <PhotoBooth
      collections={[scene(0), scene(1), scene(2), scene(3)]}
      className="scale-1.3"
    />
  );
}
```
