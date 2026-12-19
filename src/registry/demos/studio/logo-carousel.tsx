"use client";

import React from "react";

import { GradientHeading } from "@/registry/aistack/studio/gradient-heading";
import LogoCarousel from "@/registry/aistack/studio/logo-carousel";

export default function LogoCarouselDemo() {
  return (
    <div className="space-y-8 py-24">
      <div className="mx-auto flex w-full max-w-screen-lg flex-col items-center space-y-8">
        <div className="text-center">
          <GradientHeading variant="secondary">
            The best are already here
          </GradientHeading>
          <a href="#">
            <GradientHeading size="xxl">Join them</GradientHeading>
          </a>
        </div>

        <LogoCarousel columnCount={3} />
      </div>
    </div>
  );
}
