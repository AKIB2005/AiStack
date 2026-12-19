### When to use

- Citing web results inside an AI answer

### Usage

```tsx
import { Source, SourceTrigger, SourceContent } from "@/components/ui/source-citation";

<Source href="https://example.com/article">
  <SourceTrigger label={1} />
  <SourceContent title="Article title" description="One-line summary" />
</Source>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| href (Source) | `string` |  | Required. Link |
| label (Trigger) | `string \| number` | `domain` | Chip text |
| showFavicon (Trigger) | `boolean` | `false` | Show the site icon in the chip |
| title / description (Content) | `string` |  | Required. Hover card text |
| showFavicon (Content) | `boolean` | `true` | Show the site icon in the card |
