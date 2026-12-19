An animated gradient border that shimmers around any container.

### When to use

- Featured cards and sign-in panels
- Drawing focus to one element

### Usage

```tsx
import { ShineBorder } from "@/components/ui/shine-border"
```

```tsx
<div className="relative h-[500px] w-full overflow-hidden">
  <ShineBorder />
</div>
```

### Props

| Prop          | Type                  | Default     | Description                                                         |
| ------------- | --------------------- | ----------- | ------------------------------------------------------------------- |
| `className`   | `string`              | `-`         | The class name to be applied to the component.                      |
| `duration`    | `number`              | `14`        | Defines the animation duration to be applied on the shining border. |
| `shineColor`  | `string \| string[]`  | `"#000000"` | Color of the border, can be a single color or an array of colors.   |
| `borderWidth` | `number`              | `1`         | Width of the border in pixels.                                      |
| `style`       | `React.CSSProperties` | `-`         | Additional styles to be applied to the component.                   |
