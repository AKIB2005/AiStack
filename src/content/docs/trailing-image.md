### When to use

- Images that pop out and trail behind the mouse as it moves.

### Usage

```tsx
import TrailingImage from "@/components/ui/trailing-image";

export function Example() {
  return (
    <TrailingImage className="h-96 w-full">
      <div className="h-full w-full flex items-center justify-center">
        <span className="text-[15px] text-muted-foreground">
          Move your mouse to see the trailing effect
        </span>
      </div>
    </TrailingImage>
  );
}
```
