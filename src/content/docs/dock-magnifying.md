### When to use

- App launchers, portfolio nav and floating toolbars

### Usage

```tsx
import { Dock, DockItem, DockIcon, DockLabel } from "@/components/ui/dock-magnifying";

<Dock>
  <DockItem className="rounded-full bg-muted">
    <DockLabel>Home</DockLabel>
    <DockIcon><HomeIcon /></DockIcon>
  </DockItem>
</Dock>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| magnification | `number` | `80` | Icon size at the pointer |
| distance | `number` | `150` | Pointer distance that affects icons |
| panelHeight | `number` | `64` | Dock height |
| spring | `SpringOptions` | `{ mass: 0.1, stiffness: 150, damping: 12 }` | Resize spring |
| onClick (DockItem) | `() => void` |  | Click handler for an item |
