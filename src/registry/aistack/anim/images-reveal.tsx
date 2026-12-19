/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { motion } from "motion/react";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const cards = [
  {
    src: scene(0),
    angle: "8deg",
  },
  {
    src: scene(1),
    angle: "-15deg",
  },
  {
    src: scene(2),
    angle: "-5deg",
  },
  {
    src: scene(3),
    angle: "10deg",
  },
  {
    src: scene(4),
    angle: "-5deg",
  },
];

interface CustomProps {
  index: number;
  angle: string;
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.2 },
  visible: (custom: CustomProps) => ({
    opacity: 1,
    scale: 1,
    rotate: custom.angle,
    transition: {
      delay: custom.index * 0.1,
      duration: 0.3,
      type: "spring" as const,
      stiffness: 150,
      damping: 20,
      mass: 0.5,
    },
  }),
};

export default function ImagesReveal() {
  return (
    <div>
      <h1 className="text-center text-lg font-semibold leading-tight text-foreground">
        Image Reveal
      </h1>
      <div className="relative my-10 ml-10 flex flex-row justify-center md:ml-20">
        {cards.map((card, i) => (
          <motion.img
            key={i}
            className="relative -ml-10 size-24 rounded-xl border-[6px] border-white object-cover shadow-lg md:-ml-20 md:size-36"
            src={card.src}
            custom={{ index: i, angle: card.angle }}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            whileHover={{
              scale: 1,
              rotate: "0deg",
              zIndex: 10,
              transition: { duration: 0.3, type: "spring", stiffness: 150, damping: 20 },
            }}
          />
        ))}
      </div>
    </div>
  );
}
