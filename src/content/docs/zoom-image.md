### When to use

- An image that zooms in or out smoothly on hover.

### Usage

```tsx
import ZoomImage from "@/components/ui/zoom-image";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return <ZoomImage src={scene(0)} alt="Illustrated landscape" zoom="zoomIn" />;
}
```
