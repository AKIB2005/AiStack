### When to use

- Glowing borders and hover light on cards
- Paired with Tilt for a premium card feel

### Usage

```tsx
import { Spotlight } from "@/components/ui/spotlight";

<div className="relative overflow-hidden rounded-xl">
  <Spotlight className="from-blue-500 via-blue-400 to-blue-300 blur-3xl" size={124} />
</div>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| size | `number` | `200` | Light size in px |
| springOptions | `SpringOptions` | `{ bounce: 0 }` | Follow spring |
| className | `string` |  | Gradient colors and blur |
