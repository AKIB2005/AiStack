"use client";

import { ArrowRight } from "lucide-react";

import { AnimatedShinyText } from "@/registry/aistack/glow/shiny-text-sweep";

export default function ShinyTextSweepDemo() {
  return (
    <div className="group rounded-full border border-black/5 bg-neutral-100 text-base transition-all ease-in hover:bg-neutral-200 dark:border-white/5 dark:bg-neutral-900 dark:hover:bg-neutral-800">
      <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 dark:hover:text-neutral-400">
        <span>New: agent approval cards</span>
        <ArrowRight className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
      </AnimatedShinyText>
    </div>
  );
}
