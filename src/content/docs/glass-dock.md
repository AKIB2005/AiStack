### When to use

- A glassy dock-style navigation bar whose icons grow under the pointer.

### Usage

```tsx
import { Bell, Home, Search, User } from "lucide-react";
import AnimatedDock from "@/components/ui/glass-dock";

const dockItems = [
  { title: "Home", icon: <Home />, href: "/" },
  { title: "Search", icon: <Search />, href: "/search" },
  { title: "Notifications", icon: <Bell />, href: "/notifications" },
  { title: "Profile", icon: <User />, href: "/profile" },
];

export function Example() {
  return (
    <div className="relative flex h-60 w-full items-center justify-center">
      <AnimatedDock
        items={dockItems}
        largeClassName="max-w-lg"
        smallClassName="w-full"
      />
    </div>
  );
}
```
