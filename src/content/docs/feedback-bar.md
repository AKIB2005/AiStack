### When to use

- Collecting a quick rating under an AI answer

### Usage

```tsx
import { FeedbackBar } from "@/components/ui/feedback-bar";

<FeedbackBar title="Was this helpful?" onHelpful={up} onNotHelpful={down} onClose={hide} />
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` |  | Question shown |
| icon | `ReactNode` |  | Icon before the title |
| onHelpful / onNotHelpful | `() => void` |  | Rating callbacks |
| onClose | `() => void` |  | Close button callback |
