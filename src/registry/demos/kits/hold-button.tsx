/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import HoldButton from "@/registry/aistack/kits/hold-button";

export default function HoldButtonDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
              <HoldButton />
              <HoldButton variant="green" />
              <HoldButton variant="grey" holdDuration={2000} />
          </div>
    </div>
  );
}
