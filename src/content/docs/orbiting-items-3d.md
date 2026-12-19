### When to use

- Items that orbit around a center along a 3D ellipse, scaling as they pass in front.

### Usage

```tsx
import OrbitingItems3D, {
  LucideIcons,
} from "@/components/ui/orbiting-items-3d";

export function Example() {
  return (
    <OrbitingItems3D
      radiusX={120}
      radiusY={30}
      items={LucideIcons}
      duration={25}
      tiltAngle={360 - 30}
    />
  );
}
```
