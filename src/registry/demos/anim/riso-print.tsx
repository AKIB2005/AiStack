"use client";

import RisoPrint from "@/registry/aistack/anim/riso-print";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const src = scene(0);

export default function RisoPrintDemo() {
  return (
    <RisoPrint
      src={src}
      alt="Illustrated landscape printed in spot inks"
      inks={["#ff48b0", "#0078bf"]}
      misregistration={2}
      grain={0.4}
      screen="grain"
      className="aspect-[4/5] w-[min(300px,85vw)] rounded-lg bg-[#f7f3ea]"
    />
  );
}
