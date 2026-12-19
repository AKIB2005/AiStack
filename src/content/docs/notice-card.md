### When to use

- A card for an important notice, with an accept toggle that animates on.

### Usage

```tsx
import NoticeCard from "@/components/ui/notice-card";

export function Example() {
  return (
    <NoticeCard
      acceptText="Accept"
      title="To your attention!"
      description="Due to severe weather conditions, we will be closed from 11th to 14th of January."
    />
  );
}
```
