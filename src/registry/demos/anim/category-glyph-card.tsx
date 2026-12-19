"use client";

import CategoryGlyphCard from "@/registry/aistack/anim/category-glyph-card";

const VARIANTS = ["text", "card", "list", "graphs", "navigation", "widget"];

export default function CategoryGlyphCardDemo() {
  return (
    <div className="grid w-[34rem] max-w-full grid-cols-2 gap-3 sm:grid-cols-3">
      {VARIANTS.map((variant) => (
        <div key={variant} className="group/cg flex flex-col gap-1.5">
          <CategoryGlyphCard
            variant={variant}
            className="group-hover/cg:scale-[1.02]"
          />
          <span className="text-center text-xs capitalize text-muted-foreground">
            {variant}
          </span>
        </div>
      ))}
    </div>
  );
}
