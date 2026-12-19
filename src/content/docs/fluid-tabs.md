### When to use

- Composable tabs with a sliding pill indicator and manual keyboard selection.

### Usage

Compose tabs with primitives. `FluidTabs.Icon` is optional — use `FluidTabs.Label` alone, icon alone, or both. The tab content row uses `gap-2` between children (only visible when both icon and label are present).

```tsx
import FluidTabs from "@/components/ui/fluid-tabs";
import { Landmark } from "lucide-react";

<FluidTabs defaultActiveIndex={0}>
  <FluidTabs.List aria-label="Accounts">
    <FluidTabs.Tab>
      <FluidTabs.Label>Overview</FluidTabs.Label>
    </FluidTabs.Tab>
    <FluidTabs.Tab label="Settings">
      <FluidTabs.Icon>
        <Landmark />
      </FluidTabs.Icon>
    </FluidTabs.Tab>
  </FluidTabs.List>
</FluidTabs>
```

Structure: `<nav>` wraps a `role="tablist"` container; each `FluidTabs.Tab` is a `<button role="tab">`. Icons are `aria-hidden` when a label is visible. For icon-only tabs, set the `label` prop on `FluidTabs.Tab`.

**Keyboard (manual activation):** **Tab** visits every tab; **arrow** keys move focus; **Enter** or **Space** selects the focused tab (updates `aria-selected` and the sliding pill). Click selects immediately.

Use `activeIndex` and `onActiveIndexChange` on the root for controlled mode. The pill uses a per-instance `layoutId` so multiple tab bars on one page do not clash. Focus uses a visible `ring-2` with `ring-offset-2` on the pill-shaped tab.
