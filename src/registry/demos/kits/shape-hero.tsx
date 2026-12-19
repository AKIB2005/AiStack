/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import ShapeHero from "@/registry/aistack/kits/shape-hero";

export default function ShapeHeroDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <ShapeHero as="h2" className="min-h-[380px] pt-12 pb-12 sm:pt-12" />
    </div>
  );
}
