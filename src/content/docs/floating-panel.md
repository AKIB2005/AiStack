A trigger that morphs into a floating panel with forms, color pickers or actions.

### When to use

- FloatingPanel is a composable React popover component for shadcn/ui that closes on Escape
- Use it for quick notes, feedback forms, or inline actions in toolbars

### Usage

```tsx
import {
  FloatingPanelCloseButton,
  FloatingPanelContent,
  FloatingPanelFooter,
  FloatingPanelForm,
  FloatingPanelLabel,
  FloatingPanelRoot,
  FloatingPanelSubmitButton,
  FloatingPanelTextarea,
  FloatingPanelTrigger,
} from "@/components/FloatingPanel";
```

```typescriptreact
export default function FloatingPanelDemo() {
  const handleSubmit = (note: string) => {
    console.log("Submitted note:", note);
  };

  return (
    <div className="p-8">
      <h1 className="mb-4 text-2xl font-bold">
        Headless Composable FloatingPanel Demo
      </h1>
      <FloatingPanelRoot>
        <FloatingPanelTrigger>Add Note</FloatingPanelTrigger>
        <FloatingPanelContent>
          <FloatingPanelForm onSubmit={handleSubmit}>
            <FloatingPanelLabel htmlFor="note-input">
              Add Note
            </FloatingPanelLabel>
            <FloatingPanelTextarea id="note-input" />
            <FloatingPanelFooter>
              <FloatingPanelCloseButton />
              <FloatingPanelSubmitButton />
            </FloatingPanelFooter>
          </FloatingPanelForm>
        </FloatingPanelContent>
      </FloatingPanelRoot>
    </div>
  );
}
```

### Customization

The FloatingPanel component is highly customizable. You can modify the styles of each sub-component by passing className props or by wrapping them in your own styled components. The animation behavior can be adjusted by modifying the `TRANSITION` object in the component's source code.

### Accessibility

The FloatingPanel component includes basic accessibility features such as:

- Keyboard navigation support (Escape key to close)
- Proper ARIA attributes
- Focus management
- Label association with form elements

However, depending on your specific use case, you may need to add additional accessibility features to ensure full compliance with WCAG guidelines.
