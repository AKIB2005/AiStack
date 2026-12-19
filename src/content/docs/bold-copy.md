### When to use

- Large outlined text behind a bold version that swaps on hover.

### Usage

```tsx
import BoldCopy from "@/components/ui/bold-copy";

export function Example() {
  return (
    <BoldCopy
      text="AiStack"
      size="md"
      backgroundTextClassName=""
      textClassName=""
    />
  );
}
```

### Font

The headline asks for the free Tourney variable font and falls back to your sans-serif. To get the outlined display look, load it yourself, for example with `npm i @fontsource-variable/tourney` and `import "@fontsource-variable/tourney"` in your layout.
