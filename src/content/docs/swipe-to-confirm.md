### When to use

- A swipe-to-confirm control with a sliding fill and a label that changes when done.

### Usage

```tsx
import SwipeButton from "@/components/ui/swipe-to-confirm";

export function Example() {
  return (
    <SwipeButton
      className=""
      secondText="Get access"
      firstText="Get access"
      firstClass="bg-orange-500 text-white"
      secondClass="bg-red-500 text-white"
    />
  );
}
```
