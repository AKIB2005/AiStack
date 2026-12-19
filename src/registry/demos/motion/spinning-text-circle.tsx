"use client";

import { SpinningText } from "@/registry/aistack/motion/spinning-text-circle";

export default function SpinningTextCircleDemo() {
  return (
    <div className="flex h-40 w-40 items-center justify-center">
      <SpinningText radius={5} fontSize={1.2} className="leading-none font-medium text-foreground">
        {`pre-order • pre-order • pre-order • `}
      </SpinningText>
    </div>
  );
}
