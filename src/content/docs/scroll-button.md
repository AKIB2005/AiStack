### When to use

- Inside a Chat Container, so users can return to the newest message

### Usage

```tsx
import { ScrollButton } from "@/components/ui/scroll-button";

<ChatContainerRoot>
  <ChatContainerContent>{messages}</ChatContainerContent>
  <ScrollButton className="absolute right-4 bottom-4" />
</ChatContainerRoot>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | `Button variant` | `'outline'` | Button style |
| size | `Button size` | `'sm'` | Button size |
| className | `string` |  | Position and extra classes |
