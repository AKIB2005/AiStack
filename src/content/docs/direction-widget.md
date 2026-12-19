### When to use

- A direction tile that adapts its arrow and copy to the next turn and distance.

### Usage

```tsx
import DirectionCard, {
  testDirectionProps,
} from "@/components/ui/direction-widget";

export function Example() {
  return <DirectionCard {...testDirectionProps} duration={5000} />;
}
```
