### When to use

- Logo clouds, testimonials and covers scrolling forever

### Usage

```tsx
import { InfiniteSlider } from "@/components/ui/infinite-slider";

<InfiniteSlider gap={24} speedOnHover={20}>
  <Logo /> <Logo /> <Logo />
</InfiniteSlider>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| gap | `number` | `16` | Space between items in px |
| speed | `number` | `100` | Pixels per second |
| speedOnHover | `number` |  | Speed while hovered |
| direction | `'horizontal' \| 'vertical'` | `'horizontal'` | Scroll axis |
| reverse | `boolean` | `false` | Scroll the other way |
