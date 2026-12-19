A tablet device frame in SVG that shows any image or content.

### Usage

```tsx showLineNumbers
import { Ipad } from "@/components/ui/tablet-frame"
```

```tsx showLineNumbers
<Ipad
  src="/screenshots/app.jpg"
  width={520}
  height={400}
  className="size-full"
/>
```

### Props

| Prop        | Type     | Default | Description                                      |
| ----------- | -------- | ------- | ------------------------------------------------ |
| `src`       | `string` | `-`     | The source of the image to display on the screen |
| `width`     | `number` | `520`   | The width of the iPad mockup                     |
| `height`    | `number` | `400`   | The height of the iPad mockup                    |
| `className` | `string` | `-`     | Additional CSS classes for styling               |
