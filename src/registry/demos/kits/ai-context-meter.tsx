/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import AIContextMeter from "@/registry/aistack/kits/ai-context-meter";

export default function AiContextMeterDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <AIContextMeter className="mt-80" defaultOpen />
    </div>
  );
}
