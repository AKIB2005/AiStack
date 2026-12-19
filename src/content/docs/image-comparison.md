### When to use

- Before and after edits, light vs dark themes, redesigns

### Usage

```tsx
import { ImageComparison, ImageComparisonImage, ImageComparisonSlider } from "@/components/ui/image-comparison";

<ImageComparison className="aspect-video">
  <ImageComparisonImage src="/before.png" alt="Before" position="left" />
  <ImageComparisonImage src="/after.png" alt="After" position="right" />
  <ImageComparisonSlider className="bg-white" />
</ImageComparison>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| enableHover | `boolean` |  | Follow the pointer instead of dragging |
| springOptions | `SpringOptions` |  | Smooth the slider movement |
| position (Image) | `'left' \| 'right'` |  | Required. Which side the image is on |
| src / alt (Image) | `string` |  | Required. Image source and text |
