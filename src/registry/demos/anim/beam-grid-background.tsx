"use client";

import AnimatedBeam from "@/registry/aistack/anim/beam-grid-background";

export default function BeamGridBackgroundDemo() {
  return (
    <AnimatedBeam>
      <div className="flex min-h-96 w-full flex-col items-center justify-center text-lg text-white md:text-2xl">
        <div className="max-w-lg rounded-xl p-4 text-center font-light backdrop-blur-sm">
          Look at the <span className="line-through">stars</span>{" "}
          <strong>meteors</strong>! Look how they{" "}
          <span className="line-through">shine</span> <strong>fall</strong> for
          you!
          <small className="mt-5 block text-sm text-white/30">
            Your hero copy goes here
          </small>
        </div>
      </div>
    </AnimatedBeam>
  );
}
