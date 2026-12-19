Columns of logos that swap out one at a time with a staggered blur animation.

### When to use

- Logo Carousel is a React component for shadcn/ui animated with Motion
- Use it on landing pages and marketing sites to show customers, partners, or integrations in a compact space

### Usage

```tsx
export default function LogoCarouselDemo() {
  return <LogoCarousel />;
}
```

### Props

| Prop        | Type     | Default | Description                           |
| ----------- | -------- | ------- | ------------------------------------- |
| columnCount | `number` | `2`     | Number of columns to display logos in |

### Features

- Smooth animations using Framer Motion
- Automatic logo cycling with configurable columns
- Randomized logo distribution for visual variety
- SVG logo support with consistent sizing
- Responsive design that works across different screen sizes
