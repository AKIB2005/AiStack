### When to use

- A round button that fans links out around it in a circle, with keyboard support.

### Usage

```tsx
import {
  Bell,
  Camera,
  Heart,
  Home,
  Mail,
  Music,
  Search,
  Settings,
} from "lucide-react";

import FlowerMenu from "@/components/ui/flower-menu";

export function Example() {
  return (
    <FlowerMenu
      menuItems={[
        { icon: Home, href: "#", label: "Home" },
        { icon: Search, href: "#", label: "Search" },
        { icon: Bell, href: "#", label: "Alerts" },
        { icon: Mail, href: "#", label: "Inbox" },
        { icon: Heart, href: "#", label: "Favorites" },
        { icon: Camera, href: "#", label: "Camera" },
        { icon: Music, href: "#", label: "Music" },
        { icon: Settings, href: "#", label: "Settings" },
      ]}
      animationDuration={220}
      togglerSize={48}
      triggerLabel="Quick actions"
    />
  );
}
```

### How it works

The old version hid a checkbox behind the hamburger. This one uses a plain `<button>` with `aria-expanded`, `aria-haspopup="menu"`, and `aria-controls` wired to the petal list.

Each link is a `role="menuitem"` and needs a `label` prop (surfaced as `aria-label` plus an `sr-only` span). Every petal shares the same center point. The `<li>` gets `rotate(angle) translateX(-orbit)`; the link inside counter-rotates so the icon stays upright. Open stagger is `10ms + index × 20ms` on `transition-delay`; close runs the same delays in reverse. Default duration is 220ms (the original was 500ms or more).

Container width and height are computed from `togglerSize`, `petalGap`, and how many items you pass in, so petals don't clip at the edge. `togglerSize` won't go below 44px. Arrow keys move focus around the ring; Escape or a tap outside closes the menu and sends focus back to the trigger. With `prefers-reduced-motion: reduce`, the petal transitions are turned off.
