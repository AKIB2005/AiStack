### When to use

- Image generation results inside chat

### Usage

```tsx
import { Image } from "@/components/ui/generated-image";

<Image base64={result.base64} mediaType="image/png" alt="Generated poster" />
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| base64 | `string` |  | Base64 image data |
| uint8Array | `Uint8Array` |  | Raw bytes, used when there is no base64 |
| mediaType | `string` | `'image/png'` | MIME type |
| alt | `string` |  | Required. Alt text |
