A carousel of tips with a progress bar, made to keep people company while something loads.

### When to use

- Loading Carousel is a React carousel component for shadcn/ui built on Embla and Motion
- Use it on loading screens, onboarding flows, or waiting states to show helpful tips while content loads

### Usage

```tsx
export default function LoadingCarouselDemo() {
  return <LoadingCarousel />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| tips | `Tip[]` | `defaultTips` | Array of tips to display in the carousel |
| autoplayInterval | `number` | `4000` | Time in milliseconds between slides |
| showNavigation | `boolean` | `false` | Show previous/next navigation buttons |
| showIndicators | `boolean` | `true` | Show slide indicator dots |
| showProgress | `boolean` | `true` | Show progress bar for current slide |
| aspectRatio | `"video" \| "square" \| "wide"` | `"video"` | Aspect ratio of the carousel |
| textPosition | `"top" \| "bottom"` | `"bottom"` | Position of the tip text |
| onTipChange | `(index: number) => void` | - | Callback function when tip changes |
| backgroundTips | `boolean` | `false` | Show tips on the image background |
| backgroundGradient | `boolean` | `false` | Show gradient overlay on background |
| shuffleTips | `boolean` | `false` | Randomly shuffle the order of tips |
