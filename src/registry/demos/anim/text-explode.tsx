"use client";

import TextExplode from "@/registry/aistack/anim/text-explode";

export default function TextExplodeDemo() {
  return (
    <TextExplode
      text="Boom 🧨 🎉"
      mode="loop"
      className="text-6xl font-semibold text-red-500"
    />
  );
}
