### When to use

- A card that flips 180 degrees on the X or Y axis to show its back.

### Usage

`FlipCard` is bare bones: perspective, hover flip, and front/back faces. You bring the markup and styling.

Pass `rotate="x"` or `rotate="y"` (default) on the root. Style each face with `className` on `FlipCard.Front` and `FlipCard.Back`.

```tsx
import FlipCard from "@/components/ui/flip-card";

<FlipCard rotate="y" className="aspect-[3/4] w-72">
  <FlipCard.Front>
    <img src="/photo.jpg" alt="Programming" className="h-full w-full rounded-4xl [corner-shape:squircle] object-cover shadow-sm" />
    <div className="absolute inset-x-6 bottom-6 text-lg font-semibold leading-tight text-white">Programming</div>
  </FlipCard.Front>
  <FlipCard.Back className="rounded-4xl [corner-shape:squircle] bg-black/80 p-6 text-white shadow-sm">
    <h2 className="text-lg font-semibold leading-tight">What is programming?</h2>
    <p className="mt-4 text-[15px] text-white/80">Your copy here.</p>
  </FlipCard.Back>
</FlipCard>
```
