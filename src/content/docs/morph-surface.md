A small surface that morphs from a button into a feedback form and back.

### When to use

- MorphSurface is a React component for shadcn/ui with controlled or uncontrolled open state
- Use it for feedback widgets, quick notes, or inline forms, where Escape closes the panel and Cmd+Enter submits

### Usage

```tsx
import { MorphSurface } from "@/components/ui/morph-surface";
```

```tsx
<MorphSurface />
```

### Props

#### MorphSurface Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `collapsedWidth` | `number \| "auto"` | `360` | Width when collapsed |
| `collapsedHeight` | `number` | `44` | Height when collapsed |
| `expandedWidth` | `number` | `360` | Width when expanded |
| `expandedHeight` | `number` | `200` | Height when expanded |
| `animationSpeed` | `number` | `1` | Animation speed divisor (higher = slower, lower = faster) |
| `springConfig` | `SpringConfig` | - | Custom spring animation configuration |
| `triggerLabel` | `string` | `"Feedback"` | Label text for the trigger button |
| `triggerIcon` | `React.ReactNode` | - | Icon to display in the trigger button |
| `placeholder` | `string` | `"What's on your mind?"` | Placeholder text for the textarea input |
| `submitLabel` | `string` | `"⌘ Enter"` | Label for the submit button |
| `onSubmit` | `(data: FormData) => void \| Promise<void>` | - | Callback when form is submitted |
| `onOpen` | `() => void` | - | Callback when surface opens |
| `onClose` | `() => void` | - | Callback when surface closes |
| `onSuccess` | `() => void` | - | Callback after successful submission |
| `isOpen` | `boolean` | - | Controlled state for open/close |
| `onOpenChange` | `(open: boolean) => void` | - | Callback for controlled state changes |
| `className` | `string` | - | Additional CSS classes for the root container |
| `triggerClassName` | `string` | - | Additional CSS classes for the trigger button |
| `contentClassName` | `string` | - | Additional CSS classes for the content area |
| `renderTrigger` | `(props: TriggerProps) => React.ReactNode` | - | Custom render function for the trigger |
| `renderContent` | `(props: ContentProps) => React.ReactNode` | - | Custom render function for the content |
| `renderIndicator` | `(props: IndicatorProps) => React.ReactNode` | - | Custom render function for the indicator dot |

#### SpringConfig Type

```tsx
type SpringConfig = {
  type: "spring";
  stiffness: number;
  damping: number;
  mass?: number;
  delay?: number;
};
```

#### Render Props Types

```tsx
interface TriggerProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
}

interface ContentProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void | Promise<void>;
  className?: string;
}

interface IndicatorProps {
  success: boolean;
  isOpen: boolean;
  className?: string;
}
```

### Features

- **Smooth Animations**: Uses Framer Motion for fluid morphing transitions
- **Customizable Dimensions**: Configure width and height for both collapsed and expanded states
- **Form Handling**: Built-in form submission with FormData extraction
- **Controlled & Uncontrolled**: Support for both controlled and uncontrolled state management
- **Customizable Content**: Customize labels, placeholders, icons, and styling
- **Render Props**: Full control over trigger, content, and indicator rendering
- **Keyboard Shortcuts**: Built-in support for ⌘ Enter (submit) and Escape (close)
- **Success States**: Visual feedback with animated checkmark indicator
- **Accessibility**: Proper focus management and keyboard navigation
- **Click Outside**: Automatically closes when clicking outside the component

### Notes

- The component automatically focuses the textarea when opened
- Click outside the component to close it
- Form submission extracts FormData from the form element
- Success indicator shows for 1.5 seconds after successful submission
- The component uses layoutId animations for smooth morphing transitions
- Works seamlessly in both light and dark modes
