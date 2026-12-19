A thin gradient bar fixed to the top of the page that fills as the reader scrolls.

### When to use

- Long articles, docs and changelogs
- Showing reading progress without a sidebar

### Usage

```tsx
import { ScrollProgress } from "@/components/ui/page-scroll-progress"
```

```tsx
<ScrollProgress />
```

### Props

| Prop        | Type     | Default | Description                                   |
| ----------- | -------- | ------- | --------------------------------------------- |
| `className` | `string` | `-`     | The class name to be applied to the component |

The `ScrollProgress` component also accepts all properties of the `HTMLDivElement` type.
