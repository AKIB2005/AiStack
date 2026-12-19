Text surrounded by small stars that twinkle in and out.

### When to use

- Celebrations and launch headings
- Highlighting a single key word

### Usage

```tsx
import { SparklesText } from "@/components/ui/sparkles-text"
```

```tsx
<SparklesText>Sparkles Text</SparklesText>
```

### Props

| Prop            | Type     | Default                                 | Description                                        |
| --------------- | -------- | --------------------------------------- | -------------------------------------------------- |
| `children`      | `string` | `-`                                     | The content to display                             |
| `className`     | `string` | `-`                                     | The class name to be applied to the sparkles text. |
| `sparklesCount` | `number` | `10`                                    | sparkles count that appears on the text            |
| `colors`        | `object` | `{first: '#9E7AFF', second: '#FE8BBB'}` | the sparkles colors                                |
