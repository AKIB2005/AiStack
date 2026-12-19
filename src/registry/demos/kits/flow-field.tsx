/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import FlowField from "@/registry/aistack/kits/flow-field";

export default function FlowFieldDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="relative h-[380px] w-full self-stretch overflow-hidden bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
              <FlowField>
                  <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
                      <h2 className="font-semibold text-4xl tracking-tight sm:text-5xl">Ship with the wind</h2>
                      <p className="max-w-sm text-base text-zinc-500 dark:text-zinc-400">The air parts around your cursor and swirls in its wake. Click anywhere for a gust.</p>
                  </div>
              </FlowField>
          </div>
    </div>
  );
}
