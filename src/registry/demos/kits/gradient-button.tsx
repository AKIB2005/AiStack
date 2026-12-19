/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import GradientButton from "@/registry/aistack/kits/gradient-button";

export default function GradientButtonDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex flex-col gap-2">
              <GradientButton label="Gradient Button" />
              <GradientButton label="Gradient Button" variant="orange" />
              <GradientButton variant="purple">Gradient Button</GradientButton>
          </div>
    </div>
  );
}
