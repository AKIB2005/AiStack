"use client";

import { Spotlight } from "@/registry/aistack/motion/spotlight";
import { Tilt } from "@/registry/aistack/motion/tilt";

const spring = { stiffness: 26.7, damping: 4.1, mass: 0.2 };

export default function TiltDemo() {
  return (
    <div className="aspect-video w-72">
      <Tilt
        rotationFactor={6}
        isRevese
        style={{ transformOrigin: "center center" }}
        springOptions={spring}
        className="group relative rounded-lg"
      >
        <Spotlight className="z-10 from-white/50 via-white/20 to-white/10 blur-2xl" size={248} springOptions={spring} />
        <div className="h-40 w-full rounded-lg bg-gradient-to-br from-slate-700 via-indigo-700 to-fuchsia-600 grayscale duration-700 group-hover:grayscale-0" />
      </Tilt>
      <div className="flex flex-col space-y-0.5 pt-3">
        <h3 className="font-mono text-sm font-medium text-muted-foreground">Orbit, 2026</h3>
        <p className="text-sm text-foreground">Short film poster</p>
      </div>
    </div>
  );
}
