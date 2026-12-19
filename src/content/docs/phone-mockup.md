A modern smartphone frame with a pill-shaped notch, status bar and selectable frame colors. Drop any screen inside.

### When to use

- Apple iPhone 17 Pro Max is a React device mockup component for shadcn/ui
- Use it to present mobile app screens on landing pages, product launches, or portfolio case studies

### Usage

`IPhone17ProMax` is a client component. Pass `children` for the screen body, and use `dynamicIslandSize`, `frameColor`, and optional callbacks to match your layout.

```tsx
import { IPhone17ProMax } from "@/components/apple-iphone-17-pro";

export function Hero() {
  return (
    <IPhone17ProMax frameColor="graphite" dynamicIslandSize="default" time="9:41">
      <div className="flex flex-1 items-center justify-center text-sm">Your UI</div>
    </IPhone17ProMax>
  );
}
```
