A browser window frame in several styles with tabs, sidebar and an address bar.

### When to use

- BrowserWindow is a React browser mockup component for shadcn/ui
- Use it to present app screenshots, live demos, or product previews on landing pages and docs

### Usage

```tsx
import { BrowserWindow } from "@/components/ui/mock-browser-window";
```

#### Basic Usage

```tsx
<BrowserWindow>
  <div className="p-8">Your content here</div>
</BrowserWindow>
```

### Props

#### BrowserWindow Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | - | Custom content to display inside the window |
| `className` | `string` | - | Additional CSS classes |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Window size |
| `showSidebar` | `boolean` | `false` | Whether to show the sidebar |
| `sidebarPosition` | `"left" \| "right" \| "top" \| "bottom"` | `"left"` | Position of the sidebar |
| `headerStyle` | `"minimal" \| "full"` | `"minimal"` | Header style: minimal or with address bar |
| `variant` | `"chrome" \| "safari" \| "generic"` | `"generic"` | Browser variant style |
| `theme` | `"light" \| "dark" \| "auto"` | `"auto"` | Color theme |
| `url` | `string` | - | URL to display in the address bar |
| `sidebarItems` | `SidebarItem[]` | - | Array of sidebar items |
| `texture` | `TextureType` | `"none"` | Texture overlay type |
| `textureOpacity` | `number` | `0.25` | Opacity of the texture overlay |

#### SidebarItem Interface

| Property | Type               | Description                        |
| -------- | ------------------ | ---------------------------------- |
| `icon`   | `React.ReactNode`  | Optional icon for the sidebar item |
| `label`  | `string`           | Label text                         |
| `active` | `boolean`          | Whether the item is active         |
| `badge`  | `string \| number` | Optional badge display             |

### Features

- **Multiple Browser Variants**: Chrome, Safari, and generic styles
- **Customizable Header**: Minimal or full header with address bar
- **Flexible Sidebar**: Show/hide sidebar with configurable position (left, right, top, bottom)
- **Multiple Sizes**: Small, medium, large, and extra-large presets
- **Theme Support**: Light, dark, or auto theme
- **Sidebar Items**: Support for icons, labels, badges, and active states
- **Custom Content**: Add any React content inside the window
- **Texture Overlays**: Optional texture overlays for visual effects
