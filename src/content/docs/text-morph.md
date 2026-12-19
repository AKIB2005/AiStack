### When to use

- Button labels that change state (Continue to Confirm)
- Status words that swap

### Usage

```tsx
import { TextMorph } from "@/components/ui/text-morph";

<button><TextMorph>{label}</TextMorph></button>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | Required. Current text |
| as | `ElementType` | `'p'` | Rendered element |
| variants / transition | `Variants / Transition` |  | Letter animation |
