/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import TeamSelector from "@/registry/aistack/kits/team-selector";

export default function TeamSelectorDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <TeamSelector pricePerSeat={12} />
    </div>
  );
}
