### When to use

- Portfolio and gallery sections with a 'View' or 'More' cursor
- Playful hover areas where the pointer should change shape

### Usage

```tsx
import { Cursor } from "@/components/ui/cursor";

<div className="relative h-80">
  <Cursor attachToParent>
    <div className="size-4 rounded-full bg-black/40" />
  </Cursor>
</div>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode` |  | Required. What follows the pointer |
| attachToParent | `boolean` |  | Only show inside the parent element |
| springConfig | `SpringOptions` |  | Smooth the movement with a spring |
| variants | `{ initial; animate; exit }` |  | Show and hide animation |
| transition | `Transition` |  | Transition for the variants |
| onPositionChange | `(x, y) => void` |  | Pointer position on every move |
