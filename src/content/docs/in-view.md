### When to use

- Section reveals on landing pages
- Anything that should fade or slide in on scroll

### Usage

```tsx
import { InView } from "@/components/ui/in-view";

<InView
  variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
  viewOptions={{ margin: "0px 0px -100px 0px" }}
  once
>
  <p>Content</p>
</InView>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variants | `{ hidden; visible }` | `fade` | Animation states |
| transition | `Transition` |  | Timing |
| viewOptions | `UseInViewOptions` |  | margin, amount and root for detection |
| once | `boolean` |  | Animate only the first time |
| as | `ElementType` | `'div'` | Rendered element |
