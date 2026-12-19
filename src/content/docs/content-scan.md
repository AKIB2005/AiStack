### When to use

- A scanning beam that sweeps over text and highlights the words it detects.

### Usage

```tsx
import ContentScan from "@/components/ui/content-scan";

export function Example() {
  return (
    <ContentScan
      content="In today's fast-paced digital landscape, it is important to note that leveraging cutting-edge solutions can unlock unparalleled value. Ultimately, teams that delve into these tools will be well positioned to navigate the ever-evolving world of work."
      highlightWords={[
        "fast-paced digital landscape",
        "it is important to note",
        "cutting-edge solutions",
        "unparalleled value",
        "delve into",
        "ever-evolving",
      ]}
      scanDuration={4}
      reverseDuration={1}
    />
  );
}
```
