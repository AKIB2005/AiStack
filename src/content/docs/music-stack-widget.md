### When to use

- Album cards that stack and unstack with a click.

### Usage

```tsx
import MusicStackInteraction from "@/components/ui/music-stack-widget";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return (
    <div className="flex w-auto items-center justify-center rounded-xl border bg-gray-900 p-4 text-white shadow-2xl">
      <MusicStackInteraction
        albums={[
          {
            id: 1,
            title: "The Dark Side of the Moon",
            artist: "Pink Floyd",
            cover: scene(0),
          },
          {
            id: 2,
            title: "Abbey Road",
            artist: "The Beatles",
            cover: scene(1),
          },
          {
            id: 3,
            title: "Thriller",
            artist: "Michael Jackson",
            cover: scene(2),
          },
          {
            id: 4,
            title: "The Wall",
            artist: "Pink Floyd",
            cover: scene(3),
          },
        ]}
      />
    </div>
  );
}
```
