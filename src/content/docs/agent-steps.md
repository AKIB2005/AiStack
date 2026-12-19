### When to use

- Showing what an agent is doing right now: searching, reading, running tests
- Collapsed summaries of finished work the user can open

### Usage

```tsx
import { Steps, StepsTrigger, StepsContent, StepsItem } from "@/components/ui/agent-steps";

<Steps defaultOpen>
  <StepsTrigger>Searching the repository</StepsTrigger>
  <StepsContent>
    <StepsItem>Reading src/app/layout.tsx</StepsItem>
    <StepsItem>Ready to respond</StepsItem>
  </StepsContent>
</Steps>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| defaultOpen / open / onOpenChange | `boolean` | `true` | Collapsible state (Steps) |
| leftIcon (StepsTrigger) | `ReactNode` |  | Icon before the label |
| swapIconOnHover (StepsTrigger) | `boolean` | `true` | Show the chevron on hover instead of the icon |
| bar (StepsContent) | `ReactNode` |  | Custom rail next to the items |
