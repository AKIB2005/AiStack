### When to use

- Swaps one line of text for another on click or hover.

### Usage

```tsx
import SwapText from "@/components/ui/swap-text";

export function Example() {
  return (
    <SwapText
      initialText="Open"
      finalText="Close"
      supportsHover
      disableClick={false}
    />
  );
}
```
