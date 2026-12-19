### When to use

- A card that opens a list of links with a staggered reveal.

### Usage

```tsx
import StaggeredCard from "@/components/ui/staggered-link-card";

export function Example() {
  return (
    <div className="min-h-80 w-full">
      <StaggeredCard
        className="mx-auto"
        links={[
          { label: "Home", href: "#" },
          { label: "About", href: "#" },
          { label: "Pricing", href: "#" },
          { label: "Contact", href: "#" },
          { label: "Careers", href: "#" },
        ]}
        delay={0.06}
        openingDelay={0.1}
      />
    </div>
  );
}
```
