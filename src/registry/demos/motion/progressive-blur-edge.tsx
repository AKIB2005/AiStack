"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { ProgressiveBlur } from "@/registry/aistack/motion/progressive-blur-edge";

export default function ProgressiveBlurEdgeDemo() {
  const [isHover, setIsHover] = useState(false);

  return (
    <div
      className="relative aspect-square h-[300px] overflow-hidden rounded-lg"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#fde047,transparent_40%),radial-gradient(circle_at_80%_70%,#f472b6,transparent_45%),linear-gradient(135deg,#1e3a8a,#7c3aed)]" />
      <ProgressiveBlur
        className="pointer-events-none absolute bottom-0 left-0 h-[75%] w-full"
        blurIntensity={0.5}
        animate={isHover ? "visible" : "hidden"}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0"
        animate={isHover ? "visible" : "hidden"}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <div className="flex flex-col items-start gap-0 px-5 py-4">
          <p className="text-base font-medium text-white">Solar Bloom</p>
          <span className="text-base text-zinc-200">Hover to reveal the caption</span>
        </div>
      </motion.div>
    </div>
  );
}
