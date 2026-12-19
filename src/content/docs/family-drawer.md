A bottom drawer that animates its height as it moves between views, for settings and flows.

### When to use

- FamilyDrawer is a React drawer component for shadcn/ui built on Vaul and Motion
- Use it for mobile settings menus, account actions, or step-by-step confirmation flows that should stay inside one bottom sheet

### Usage

The FamilyDrawer component is a multi-view drawer system that allows you to create navigation between different views within a drawer. It uses Framer Motion for smooth animations and Vaul for drawer functionality.

#### Basic Example

```tsx
import {
  FamilyDrawerAnimatedContent,
  FamilyDrawerAnimatedWrapper,
  FamilyDrawerContent,
  FamilyDrawerRoot,
  FamilyDrawerTrigger,
  FamilyDrawerViewContent,
  useFamilyDrawer,
} from "@/components/ui/family-drawer";

function DefaultView() {
  const { setView } = useFamilyDrawer();

  return (
    <>
      <header className="mb-4 flex h-[72px] items-center border-b border-border pl-2">
        <h2 className="text-[19px] font-semibold text-foreground">Menu</h2>
      </header>
      <div className="space-y-3">
        <button onClick={() => setView("settings")}>Settings</button>
        <button onClick={() => setView("profile")}>Profile</button>
      </div>
    </>
  );
}

function SettingsView() {
  const { setView } = useFamilyDrawer();

  return (
    <div>
      <h2>Settings</h2>
      <button onClick={() => setView("default")}>Back</button>
    </div>
  );
}

export default function FamilyDrawerDemo() {
  const views = {
    default: DefaultView,
    settings: SettingsView,
  };

  return (
    <FamilyDrawerRoot views={views}>
      <FamilyDrawerTrigger>Open Drawer</FamilyDrawerTrigger>
      <FamilyDrawerContent>
        <FamilyDrawerAnimatedWrapper>
          <FamilyDrawerAnimatedContent>
            <FamilyDrawerViewContent />
          </FamilyDrawerAnimatedContent>
        </FamilyDrawerAnimatedWrapper>
      </FamilyDrawerContent>
    </FamilyDrawerRoot>
  );
}
```

### Customization

The FamilyDrawer component is highly customizable. You can:

- Customize styles by passing `className` props to components
- Define custom views with your own components
- Control animations by modifying the transition durations
- Use `asChild` prop to compose with your own styled components

### Accessibility

The FamilyDrawer component includes:

- Keyboard navigation support (Escape key to close)
- Proper ARIA attributes via Vaul
- Focus management
- Screen reader support

The component builds on Vaul's accessibility features, ensuring a good experience for all users.
