Quotes that slide between people, with avatar tabs to jump around.

### Usage

```tsx showLineNumbers
import FancyTestimonialsSlider from "@/components/ui/testimonial-slider"
```

```tsx showLineNumbers
const testimonials = [
  {
    img: "/avatars/priya.png",
    quote: "AiStack's components make building UIs effortless Great work!",
    name: "Priya",
    role: "Developer",
  },
  {
    img: "/avatars/nick.png",
    quote: "AiStack simplifies complex designs with ready-to-use components.",
    name: "Nick",
    role: "Designer",
  },
]

;<FancyTestimonialsSlider testimonials={testimonials} autorotateTiming={5000} />
```

### Props

| Prop               | Type            | Default | Description                             |
| ------------------ | --------------- | ------- | --------------------------------------- |
| `testimonials`     | `Testimonial[]` | `-`     | Array of testimonial objects to display |
| `autorotateTiming` | `number`        | `7000`  | Auto-rotation timing in milliseconds    |

### Features

- **Auto-rotation**: Automatically cycles through testimonials (configurable timing)
- **Smooth transitions**: Uses Headless UI transitions for smooth animations
- **Interactive controls**: Click on testimonial buttons to manually navigate
- **Responsive design**: Adapts to different screen sizes
- **Accessibility**: Proper focus management and keyboard navigation
