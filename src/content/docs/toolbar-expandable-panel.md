A toolbar that expands into a stepped panel with smooth height changes and scroll fades.

### When to use

- Toolbar Expandable is a React toolbar component for shadcn/ui built on Motion and Radix Scroll Area
- Use it for onboarding flows, feature tours, or compact settings menus that open from a single bar

### Usage

```tsx
import ToolbarExpandable from "@/components/ui/toolbar-expandable-panel";
```

#### Basic Usage

```tsx
const steps = [
  {
    id: "step1",
    title: "First Step",
    description: "Description of the first step",
    icon: Settings,
    content: <div>Step 1 content</div>,
  },
  // ... more steps
]

<ToolbarExpandable steps={steps} badgeText="WORKFLOW" />
```

### Props

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `DynamicStep[]` | - | Array of step objects defining the toolbar content |
| `badgeText` | `string` | - | Text displayed in the badge |
| `className` | `string` | - | Additional CSS classes |
| `expanded` | `boolean` | - | Controlled expanded state |
| `onExpandedChange` | `(expanded: boolean) => void` | - | Callback for expanded state changes |
| `activeStep` | `string \| null` | - | Controlled active step ID |
| `onActiveStepChange` | `(stepId: string \| null) => void` | - | Callback for active step changes |

#### DynamicStep Interface

```tsx
interface DynamicStep {
  id: string;
  title: string;
  description: string;
  icon:
    | React.ComponentType<{ className?: string }>
    | React.ReactElement<{ className?: string }>;
  content: React.ReactNode;
}
```

| Property | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier for the step |
| `title` | `string` | Display title for the step |
| `description` | `string` | Description text for the step |
| `icon` | `React.ComponentType` or `React.ReactElement` | Icon component or element |
| `content` | `React.ReactNode` | Content to display when step is active |

### Accessibility

The component includes several accessibility features:

- Proper ARIA roles and descriptions
- Keyboard navigation support
- Screen reader friendly
- Focus management
- Touch-friendly interactions
