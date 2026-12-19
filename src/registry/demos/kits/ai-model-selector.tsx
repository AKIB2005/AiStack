/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import AIModelSelector from "@/registry/aistack/kits/ai-model-selector";

export default function AiModelSelectorDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <AIModelSelector className="mt-96" defaultOpen />
    </div>
  );
}
