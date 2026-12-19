A minimal desktop browser window frame with an address bar, for screenshots.

### Usage

```tsx showLineNumbers
import { Safari } from "@/components/ui/browser-frame"
```

```tsx showLineNumbers
<Safari
  url="AiStack.site"
  src="/screenshots/app.jpg"
/>
```

### Props

| Prop     | Type     | Default | Description                           |
| -------- | -------- | ------- | ------------------------------------- |
| `url`    | `string` | `-`     | The URL to display in the address bar |
| `src`    | `string` | `-`     | The source of the image to display    |
| `width`  | `number` | `1203`  | The width of the Safari window        |
| `height` | `number` | `753`   | The height of the Safari window       |
