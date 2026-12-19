### When to use

- Text that fills in word by word as you scroll through it.

### Usage

```tsx
import { Baby, File } from "lucide-react";
import ScrollReveal from "@/components/ui/scroll-reveal-text";

export function Example() {
  return (
    <ScrollReveal className="md:text-2xl">
      <>
        This component reveals its children{" "}
        <Baby className="scroll-baby size-5 transition-opacity duration-75 ease-in-out md:size-8" />{" "}
        as you scroll down the page{" "}
        <File className="scroll-file size-5 transition-opacity duration-75 ease-in-out md:size-8" />
        .
        <div className="my-4 w-full" />
        It uses a sticky container with a fixed height and a large space at the
        bottom. Finally, it calculates the scroll position and applies an
        opacity effect to each child based on its position.
        <div className="mt-4 w-full">Node with children.</div>
      </>
    </ScrollReveal>
  );
}
```
