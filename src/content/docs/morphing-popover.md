### When to use

- Quick inline forms like 'Add note' or 'Rename'
- Menus that should grow out of their button

### Usage

```tsx
import { MorphingPopover, MorphingPopoverTrigger, MorphingPopoverContent } from "@/components/ui/morphing-popover";

<MorphingPopover>
  <MorphingPopoverTrigger>Add note</MorphingPopoverTrigger>
  <MorphingPopoverContent><textarea /></MorphingPopoverContent>
</MorphingPopover>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| open / onOpenChange | `boolean / (open) => void` |  | Controlled state |
| defaultOpen | `boolean` |  | Initial state |
| transition | `Transition` | `spring` | Morph timing |
| variants | `Variants` |  | Content animation |
| asChild (Trigger) | `boolean` | `false` | Use the child element as the trigger |
