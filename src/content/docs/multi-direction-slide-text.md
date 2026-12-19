Two lines of text that slide in from opposite sides.

### Usage

```tsx showLineNumbers
import { MultiDirectionSlideText } from "@/components/ui/multi-direction-slide-text"
```

```tsx showLineNumbers
<MultiDirectionSlideText
  textLeft="Multidirectional"
  textRight="Slide"
  className="text-blue-600"
/>
```

### Props

| Prop        | Type     | Default | Description                                    |
| ----------- | -------- | ------- | ---------------------------------------------- |
| `textLeft`  | `string` | `""`    | The text content that slides in from the left  |
| `textRight` | `string` | `""`    | The text content that slides in from the right |
| `className` | `string` | `""`    | Additional CSS classes to apply to the element |
