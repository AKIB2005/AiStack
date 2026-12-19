A trigger that morphs into a popover panel for notes, colors or forms.

### When to use

- Popover is a composable React component for shadcn/ui built with Motion layout animations
- Use it for quick notes, inline feedback, or small menus that open in place and close on click outside

### Usage

```tsx
import {
  PopoverCloseButton,
  PopoverContent,
  PopoverFooter,
  PopoverForm,
  PopoverLabel,
  PopoverRoot,
  PopoverSubmitButton,
  PopoverTextarea,
  PopoverTrigger,
} from "@/components/Popover";
```

```typescriptreact
export default function PopoverDemo() {
  const handleSubmit = (note: string) => {
    console.log("Submitted note:", note);
  };

  return (
    <div className="p-8">
      <h1 className="mb-4 text-2xl font-bold">
        Headless Composable Popover Demo
      </h1>
      <PopoverRoot>
        <PopoverTrigger>Add Note</PopoverTrigger>
        <PopoverContent>
          <PopoverForm onSubmit={handleSubmit}>
            <PopoverLabel>Add Note</PopoverLabel>
            <PopoverTextarea />
            <PopoverFooter>
              <PopoverCloseButton />
              <PopoverSubmitButton />
            </PopoverFooter>
          </PopoverForm>
        </PopoverContent>
      </PopoverRoot>
    </div>
  );
}
```

### Customization

The Popover component is highly customizable. You can modify the styles of each sub-component by passing className props or by wrapping them in your own styled components. The animation behavior can be adjusted by modifying the `TRANSITION` object in the component's source code.

### Accessibility

The Popover component includes basic accessibility features such as:

- Keyboard navigation support (Escape key to close)
- Proper ARIA attributes
- Focus management

However, depending on your specific use case, you may need to add additional accessibility features to ensure full compliance with WCAG guidelines.
