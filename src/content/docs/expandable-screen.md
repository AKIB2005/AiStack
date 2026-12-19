A button that morphs into a full-screen panel using shared layout animations.

### When to use

- ExpandableScreen is a React component for shadcn/ui built with Motion shared layout IDs
- Use it for product detail views, onboarding flows, or sign-up forms that open from a card or button

### Usage

The ExpandableScreen component creates a morphing animation effect where a trigger element smoothly expands into a full-screen overlay. It uses Framer Motion's `layoutId` feature to create seamless transitions between states.

#### Basic Example

```tsx
import {
  ExpandableScreen,
  ExpandableScreenContent,
  ExpandableScreenTrigger,
} from "@/components/ui/expandable-screen";

export default function ExpandableScreenDemo() {
  return (
    <ExpandableScreen
      layoutId="cta-card"
      triggerRadius="100px"
      contentRadius="24px"
    >
      <div className="flex min-h-screen items-center justify-center">
        <ExpandableScreenTrigger>
          <button className="bg-primary px-6 py-3 text-primary-foreground">
            Open Screen
          </button>
        </ExpandableScreenTrigger>
      </div>

      <ExpandableScreenContent className="bg-primary">
        <div className="flex h-full items-center justify-center p-8">
          <h2 className="text-4xl text-primary-foreground">
            Full Screen Content
          </h2>
        </div>
      </ExpandableScreenContent>
    </ExpandableScreen>
  );
}
```

### Customization

The ExpandableScreen component is highly customizable:

- Adjust animation duration for faster or slower transitions
- Customize border radius for different visual styles
- Control scroll locking behavior
- Customize close button appearance or hide it entirely
- Use different layout IDs for multiple instances

### Accessibility

The ExpandableScreen component includes:

- Keyboard support (Escape key closes the expanded screen)
- Proper ARIA labels on the close button
- Focus management
- Scroll locking to prevent background interaction when expanded
