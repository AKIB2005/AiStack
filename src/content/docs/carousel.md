### When to use

- Product shots, onboarding slides and testimonials
- Galleries you want to control from your own buttons (index + onIndexChange)

### Usage

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselNavigation, CarouselIndicator } from "@/components/ui/carousel";

<Carousel>
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
  </CarouselContent>
  <CarouselNavigation />
  <CarouselIndicator />
</Carousel>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| index / onIndexChange | `number / (i) => void` |  | Controlled slide |
| initialIndex | `number` | `0` | Starting slide when uncontrolled |
| disableDrag | `boolean` | `false` | Turn off drag to swipe |
| transition (CarouselContent) | `Transition` |  | Slide animation |
| alwaysShow (CarouselNavigation) | `boolean` |  | Keep arrows visible instead of on hover |
