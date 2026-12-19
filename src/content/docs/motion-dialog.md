### When to use

- Short forms and confirmations that need focus
- When you want the native dialog element with motion on top

### Usage

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/motion-dialog";

<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent className="max-w-md bg-background p-6">
    <DialogHeader>
      <DialogTitle>Join the waitlist</DialogTitle>
      <DialogDescription>We will email you at launch.</DialogDescription>
    </DialogHeader>
    <DialogClose />
  </DialogContent>
</Dialog>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| open / onOpenChange | `boolean / (open) => void` |  | Controlled state |
| defaultOpen | `boolean` |  | Initial state when uncontrolled |
| variants | `Variants` |  | Enter and exit animation |
| transition | `Transition` |  | Animation timing |
| container (DialogContent) | `HTMLElement` | `document.body` | Portal target |
