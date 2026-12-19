"use client";

import ImageCarousel from "@/registry/aistack/anim/project-carousel";
import { scene } from "@/registry/aistack/anim/placeholder-images";

export default function ProjectCarouselDemo() {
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
