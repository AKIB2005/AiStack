/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import TypeWriter from "@/registry/aistack/kits/type-writer";

export default function TypeWriterDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <TypeWriter deleteMode="select" typos={0.06} />
    </div>
  );
}
