"use client";

import { SeparateAwayText } from "@/registry/aistack/glow/separate-away-text";

export function SeparateAwayTextDemo() {
  return (
    <SeparateAwayText
      className="font-display text-center text-4xl font-bold -tracking-widest text-black md:text-7xl md:leading-[5rem] dark:text-white"
      textLeft="Seperate"
      textRight="Away"
    />
  );
}

export default SeparateAwayTextDemo;
