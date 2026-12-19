### When to use

- Items that orbit around the center of a circle, for integration and team displays.

### Usage

```tsx
import OrbitingItems, {
  testOrbitingItems,
} from "@/components/ui/orbiting-items";

export function Example() {
  return (
    <OrbitingItems items={testOrbitingItems} radius={50} pauseOnHover={false} />
  );
}
```
