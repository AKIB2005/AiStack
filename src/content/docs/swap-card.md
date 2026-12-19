### When to use

- Two cards that swipe up and down when a toggle is flipped.

### Usage

```tsx
import SwapCard from "@/components/ui/swap-card";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return (
    <SwapCard
      firstImage={scene(0)}
      secondImage={scene(1)}
      firstTitle="First"
      secondTitle="second"
      firstDescription="This is first image"
      secondDescription="This is second image"
      story="This component allows users to toggle between two different views by clicking a button. It displays a card that flips to show either the first or second set of images, titles, and descriptions."
    />
  );
}
```
