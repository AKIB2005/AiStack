/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import BellButton from "@/registry/aistack/kits/bell-button";

export default function BellButtonDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex flex-wrap items-center justify-center gap-4">
              <BellButton />
              <BellButton label="Follow" subscribedLabel="Following" variant="compact" defaultSubscribed />
              <BellButton label="Notifications" variant="icon" />
          </div>
    </div>
  );
}
