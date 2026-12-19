### When to use

- A case study card that grows on hover to reveal a hidden tab with a link.

### Usage

```tsx
import CaseStudyCard from "@/components/ui/case-study-card";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return (
    <CaseStudyCard
      title="How a small studio doubled its bookings with one weekly report"
      category="Case study"
      link="#"
      type="content"
      image={scene(0)}
    />
  );
}
```
