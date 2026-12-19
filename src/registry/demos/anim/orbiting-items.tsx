"use client";

import OrbitingItems, {
  testOrbitingItems,
} from "@/registry/aistack/anim/orbiting-items";

export default function OrbitingItemsDemo() {
  return (
    <OrbitingItems items={testOrbitingItems} radius={50} pauseOnHover={false} />
  );
}
