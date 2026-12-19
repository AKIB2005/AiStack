A cylinder of cards you can spin by dragging, with a click-to-expand view.

### When to use

- 3D Carousel is a React image carousel for shadcn/ui built with Motion
- Use it for photo galleries, portfolio showcases, or product image browsing on landing pages

### Usage

```tsx
export default function ThreeDPhotoCarouselDemo() {
  return (
    <div className="w-full max-w-4xl">
      <div className="min-h-[500px]  flex flex-col justify-center border border-dashed rounded-lg space-y-4">
        <div className="p-2">
          <ThreeDPhotoCarousel />
        </div>
      </div>
    </div>
  );
}
```
