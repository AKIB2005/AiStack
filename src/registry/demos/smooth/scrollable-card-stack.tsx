"use client";

import ScrollableCardStack from "@/registry/aistack/smooth/scrollable-card-stack";
import { avatarSrc, photoSrc } from "@/registry/aistack/smooth/scene-art";

const people = [
  { handle: "@mayabuilds", name: "Maya Chen", scene: "harbor" },
  { handle: "@tomasr", name: "Tomás Rivera", scene: "dunes" },
  { handle: "@ines.design", name: "Inès Laurent", scene: "fjord" },
  { handle: "@leopark", name: "Leo Park", scene: "orchard" },
  { handle: "@saralind", name: "Sara Lind", scene: "canyon" },
];

const items = people.map((p) => ({
  avatar: avatarSrc(p.name),
  handle: p.handle,
  href: "#",
  id: p.scene,
  image: photoSrc(p.scene),
  imageAlt: `A ${p.scene} at golden hour`,
  name: p.name,
}));

export default function ScrollableCardStackDemo() {
  return (
    <div className="mx-auto w-full max-w-md">
      <ScrollableCardStack
        cardHeight={200}
        className="mx-auto"
        items={items}
        perspective={1200}
        transitionDuration={200}
      />
    </div>
  );
}
