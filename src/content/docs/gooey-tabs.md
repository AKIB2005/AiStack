### When to use

- Icon tabs that merge with a gooey SVG filter as the active one expands to show its label.

### Usage

Compose tabs with primitives. Each `GooeyTabs.Tab` needs a `color` class string. `GooeyTabs.Icon` is optional — label-only, icon-only, or both. The grid columns adjust automatically. Icons are decorative (`aria-hidden`) when a label is visible; use the `label` prop for icon-only tabs.

```tsx
import GooeyTabs from "@/components/ui/gooey-tabs";
import { HouseIcon } from "@phosphor-icons/react";

<GooeyTabs defaultActiveIndex={0}>
  <GooeyTabs.List>
    <GooeyTabs.Tab color="bg-violet-500 hover:bg-violet-600" label="Home">
      <GooeyTabs.Icon>
        <HouseIcon weight="duotone" aria-hidden />
      </GooeyTabs.Icon>
      <GooeyTabs.Label>Home</GooeyTabs.Label>
    </GooeyTabs.Tab>
  </GooeyTabs.List>
</GooeyTabs>
```

Use `defaultActiveIndex={-1}` for an all-icon row (none selected until Enter/Space or click). Structure: `<nav>`, inner `role="tablist"`, and `motion.button` with `role="tab"` (SVG goo filter wraps the list).

**Keyboard (manual activation):** **Tab** visits every tab; **arrow** keys move focus; **Enter** or **Space** selects. Click selects immediately.

Use `activeIndex` and `onActiveIndexChange` for controlled mode. Optional `intensity`, `contrast`, and `lightness` on the root adjust the goo filter. Label width uses CSS grid (`0fr` / `1fr`) with no layout measurement in JavaScript.
