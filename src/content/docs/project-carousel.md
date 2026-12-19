### When to use

- A responsive carousel for showing projects with smooth slide transitions.

### Usage

```tsx
import ImageCarousel from "@/components/ui/project-carousel";
import { scene } from "@/components/ui/placeholder-images";

export function Example() {
  return (
    <ImageCarousel
      items={[
        {
          id: 1,
          title: "Item 1",
          image: scene(0),
        },
        {
          id: 2,
          title: "Item 2",
          image: scene(1),
        },
        {
          id: 3,
          title: "Item 3",
          image: scene(2),
        },
        {
          id: 4,
          title: "Item 4",
          image: scene(3),
        },
        {
          id: 5,
          title: "Item 4",
          image: scene(4),
        },
      ]}
    />
  );
}
```
