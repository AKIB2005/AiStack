### When to use

- A gradient that slowly pans across its container, for cards and hero sections.

### Usage

```tsx
import { BadgeAlert } from "lucide-react";
import MovingGradient from "@/components/ui/moving-gradient-background";

export function Example() {
  return (
    <MovingGradient animated className="rounded-xl shadow-md">
      <div className="w-80 p-5">
        <h4 className="text-md mb-2 flex flex-row items-center gap-2 font-bold text-orange-500">
          <BadgeAlert />
          <span>Priority notifications</span>
        </h4>
        <p className="break-words text-sm text-black/80">
          You can set up priority notifications to be alerted on your phone or
          computer for important emails.
        </p>
      </div>
    </MovingGradient>
  );
}
```
