"use client";

import { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/registry/aistack/motion/carousel";

const SLIDES = [
  { title: "Plan", tone: "from-sky-400 to-indigo-500" },
  { title: "Build", tone: "from-emerald-400 to-teal-500" },
  { title: "Review", tone: "from-amber-300 to-orange-500" },
  { title: "Ship", tone: "from-fuchsia-400 to-rose-500" },
];

export default function CarouselDemo() {
  const [index, setIndex] = useState(0);

  return (
    <div className="relative w-full max-w-xs py-4">
      <Carousel index={index} onIndexChange={setIndex}>
        <CarouselContent className="relative">
          {SLIDES.map((slide) => (
            <CarouselItem key={slide.title} className="p-3">
              <div
                className={`flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br text-2xl font-semibold text-white ${slide.tone}`}
              >
                {slide.title}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="flex w-full justify-center gap-2 px-4">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-10 w-14 rounded-md border text-xs ${
              index === i
                ? "border-foreground text-foreground"
                : "border-border text-muted-foreground"
            }`}
          >
            {slide.title}
          </button>
        ))}
      </div>
    </div>
  );
}
