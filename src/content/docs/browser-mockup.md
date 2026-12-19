A desktop browser window frame drawn in SVG, with an address bar and room for a screenshot or video.

### When to use

- Showing a web app screenshot on a landing page
- Product tours and case studies

### Usage

```tsx
import { Safari } from "@/components/ui/browser-mockup"
```

```tsx
<Safari url="app.example.com" />
```

### Props

| Prop        | Type                  | Default     | Description                                                 |
| ----------- | --------------------- | ----------- | ----------------------------------------------------------- |
| `url`       | `string`              | `-`         | The URL to display in the Safari address bar                |
| `imageSrc`  | `string`              | `-`         | The source URL of the image to display in the Safari window |
| `videoSrc`  | `string`              | `-`         | The source URL of the video to display in the Safari window |
| `mode`      | `SafariMode`          | `"default"` | The display mode of the Safari window.                      |
| `className` | `string`              | `-`         | Additional classes applied to the wrapper `<div>`           |
| `style`     | `React.CSSProperties` | `-`         | Inline styles applied to the wrapper `<div>`                |

### Notes

- Sizing: width and height props have been removed. The size is controlled by the wrapper `<div>`. The component enforces the aspect ratio 1203/753.
- Masking: The screen area is only masked when media (src or videoSrc) is provided. Without media, only the frame is rendered.
- HTML Attributes: The Safari component accepts all standard HTMLDivElement props.
- iOS Compatibility: Video is rendered as a DOM overlay instead of foreignObject to avoid Safari/iOS masking issues.
