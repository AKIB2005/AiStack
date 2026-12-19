"use client";

import { FadeText } from "@/registry/aistack/glow/fade-text";

export default function FadeTextDemo() {
  return (
    <FadeText text="Welcome to the future" direction="in" wordDelay={0.2} />
  );
}
