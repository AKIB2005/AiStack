"use client";

import OrbitingItems3D, {
  LucideIcons,
} from "@/registry/aistack/anim/orbiting-items-3d";

export default function OrbitingItems3dDemo() {
  return (
    <OrbitingItems3D
      radiusX={120}
      radiusY={30}
      items={LucideIcons}
      duration={25}
      tiltAngle={360 - 30}
    />
  );
}
