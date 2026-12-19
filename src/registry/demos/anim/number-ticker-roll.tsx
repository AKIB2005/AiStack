"use client";

import Ticker from "@/registry/aistack/anim/number-ticker-roll";

export default function NumberTickerRollDemo() {
  return (
    <Ticker
      value="456.78"
      delay={250}
      className="text-4xl md:text-7xl font-black"
    />
  );
}
