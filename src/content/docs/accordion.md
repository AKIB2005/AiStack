### When to use

- FAQs, settings groups and any list where one section should be open at a time
- When you want animated expand and collapse without a heavy UI library

### Usage

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

<Accordion transition={{ duration: 0.2, ease: "easeInOut" }}>
  <AccordionItem value="billing">
    <AccordionTrigger>How does billing work?</AccordionTrigger>
    <AccordionContent>Monthly, per active seat.</AccordionContent>
  </AccordionItem>
</Accordion>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| expandedValue | `React.Key \| null` |  | Controlled open item |
| onValueChange | `(value) => void` |  | Called when the open item changes |
| variants | `{ expanded; collapsed }` |  | Motion variants for the content |
| transition | `Transition` |  | Motion transition for open and close |
| value (AccordionItem) | `React.Key` |  | Required. Identifies the item |
