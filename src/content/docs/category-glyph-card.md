### When to use

- A card-sized line illustration for a kind of UI (text, list, card, chart, menu and more) whose parts animate on hover.

### Usage

```tsx
import CategoryGlyphCard from "@/components/ui/category-glyph-card";

const VARIANTS = ["text", "card", "list", "graphs", "navigation", "widget"];

export function Example() {
  return (
    <div className="grid w-[34rem] max-w-full grid-cols-2 gap-3 sm:grid-cols-3">
      {VARIANTS.map((variant) => (
        <div key={variant} className="group/cg flex flex-col gap-1.5">
          <CategoryGlyphCard
            variant={variant}
            className="group-hover/cg:scale-[1.02]"
          />
          <span className="text-center text-xs capitalize text-muted-foreground">
            {variant}
          </span>
        </div>
      ))}
    </div>
  );
}
```
