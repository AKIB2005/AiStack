"use client";

import SwapCard from "@/registry/aistack/anim/swap-card";
import { scene } from "@/registry/aistack/anim/placeholder-images";

export default function SwapCardDemo() {
  return (
    <SwapCard
      firstImage={scene(0)}
      secondImage={scene(1)}
      firstTitle="First"
      secondTitle="second"
      firstDescription="This is first image"
      secondDescription="This is second image"
      story="This component allows users to toggle between two different views by clicking a button. It displays a card that flips to show either the first or second set of images, titles, and descriptions."
    />
  );
}
