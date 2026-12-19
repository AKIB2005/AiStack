### When to use

- Two soft, blurred color blobs that drift and morph behind your content.

### Usage

```tsx
import BlurryBlob from "@/components/ui/blurry-blob-background";

export function Example() {
  return (
    <BlurryBlob
      className="rounded-xl opacity-45"
      firstBlobColor="bg-purple-400"
      secondBlobColor="bg-blue-400"
    />
  );
}
```
