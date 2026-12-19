### When to use

- A tilted image with a contrasting card behind it that straightens on hover.

### Usage

```tsx
import TiltedCover from "@/components/ui/tilted-cover";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return (
    <TiltedCover
      direction="left"
      tiltCover
      image={{
        alt: "Illustrated landscape",
        src: scene(0),
      }}
    >
      <div className="p-3">
        <div className="mb-2 text-lg font-semibold leading-tight text-foreground">
          Golden hour trail
        </div>
        <p className="text-[13px] text-muted-foreground">
          A short ridge walk that ends above the valley just as the sun drops
          behind the hills.
        </p>
      </div>
    </TiltedCover>
  );
}
```
