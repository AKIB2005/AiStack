A full-bleed image or video background with light or dark overlay and a play/pause control.

### When to use

- BgMedia is a React background component for shadcn/ui
- Use it for landing page heroes, event pages, or portfolio intros that lead with photography or footage

### Usage

```tsx
import BackgroundMedia from "@/components/ui/bg-media";

export default function BgMediaDemo() {
  return (
    <div className="w-full ">
      <div className="min-w-[20rem] md:min-w-[40rem] lg:md:min-w-[50rem]">
        <BackgroundMedia
          type="video"
          variant="light"
          src="/videos/hero.mp4"
        />
      </div>
    </div>
  );
}
```
