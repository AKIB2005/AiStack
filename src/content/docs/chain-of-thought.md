### When to use

- Exposing how a model reached an answer, step by step
- Plans an agent wrote before acting

### Usage

```tsx
import { ChainOfThought, ChainOfThoughtStep, ChainOfThoughtTrigger, ChainOfThoughtContent, ChainOfThoughtItem } from "@/components/ui/chain-of-thought";

<ChainOfThought>
  <ChainOfThoughtStep>
    <ChainOfThoughtTrigger>Comparing approaches</ChainOfThoughtTrigger>
    <ChainOfThoughtContent>
      <ChainOfThoughtItem>Merge sort is stable</ChainOfThoughtItem>
    </ChainOfThoughtContent>
  </ChainOfThoughtStep>
</ChainOfThought>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| isLast (Step) | `boolean` | `false` | Hides the connector after the last step |
| leftIcon (Trigger) | `ReactNode` |  | Icon before the label |
| swapIconOnHover (Trigger) | `boolean` | `true` | Show the chevron on hover |
