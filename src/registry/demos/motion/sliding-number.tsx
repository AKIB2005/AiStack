"use client";

import { useEffect, useState } from "react";
import { SlidingNumber } from "@/registry/aistack/motion/sliding-number";

export default function SlidingNumberDemo() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-0.5 font-mono text-3xl text-foreground">
      <SlidingNumber value={time.getHours()} padStart />
      <span className="text-muted-foreground">:</span>
      <SlidingNumber value={time.getMinutes()} padStart />
      <span className="text-muted-foreground">:</span>
      <SlidingNumber value={time.getSeconds()} padStart />
    </div>
  );
}
