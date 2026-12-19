### When to use

- A floating action button that expands into a row of actions on click.

### Usage

```tsx
import { Copy, Edit, Share2, Trash } from "lucide-react";
import SpeedDial from "@/components/ui/speed-dial";

const actionButtons = [
  {
    icon: <Copy className="size-5" />,
    label: "Copy",
    key: "copy",
    action: () => {},
  },
  {
    icon: <Edit className="size-5" />,
    label: "Edit",
    key: "edit",
    action: () => {},
  },
  {
    icon: <Share2 className="size-5" />,
    label: "Share",
    key: "share",
    action: () => {},
  },
  {
    icon: <Trash className="size-5" />,
    label: "Delete",
    key: "delete",
    action: () => {},
  },
];

export function Example() {
  return (
    <SpeedDial
      direction="right"
      actionButtons={actionButtons}
      triggerLabel="Document actions"
    />
  );
}
```

### How it works

Click opens the menu; hover doesn't. That matters on touch devices. The trigger is a `<button>` with `aria-expanded`, `aria-haspopup="menu"`, and `aria-controls` pointing at the action list, which only mounts while open.

Each action is a `role="menuitem"` at `size-11` (44×44 px). Labels live in `aria-label` and an `sr-only` span, not beside the icon. The action list is positioned absolutely (`left-full`, `bottom-full`, and so on relative to `direction`) so the FAB doesn't jump when items appear.

Motion is CSS only: direction-specific `@keyframes` in the component's CSS, 120ms per item, staggered with `animation-delay: calc(12ms + var(--i) * 22ms)`. No Motion package. The plus icon rotates 45° via `transition-transform` over 150ms. Reduced-motion users get the layout without the keyframes.

Keyboard: arrows move along the axis you picked with `direction`; Home and End hit the first and last item; Escape or an outside tap closes and refocuses the trigger.
