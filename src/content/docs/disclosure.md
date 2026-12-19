### When to use

- One 'Read more' or 'Details' section
- Cards that reveal extra info on click

### Usage

```tsx
import { Disclosure, DisclosureTrigger, DisclosureContent } from "@/components/ui/disclosure";

<Disclosure>
  <DisclosureTrigger><button type="button">Show details</button></DisclosureTrigger>
  <DisclosureContent>Hidden content</DisclosureContent>
</Disclosure>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| open / onOpenChange | `boolean / (open) => void` | `false` | Controlled state |
| variants | `{ expanded; collapsed }` |  | Content animation |
| transition | `Transition` |  | Animation timing |
| className | `string` |  | Classes on the wrapper |
