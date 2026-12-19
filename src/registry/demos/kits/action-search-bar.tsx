/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import ActionSearchBar, {
  type CommandItem,
} from "@/registry/aistack/kits/action-search-bar";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * Docs demo only: actions pretend to do work for a moment so the row's
 * spinner shows; links resolve at once.
 */
function run(item: CommandItem) {
  return item.href ? undefined : wait(700);
}

export default function ActionSearchBarDemo() {
  return (
    <div className="flex min-h-[380px] w-full justify-center px-4 pt-6">
      <ActionSearchBar onSelect={run} />
    </div>
  );
}
