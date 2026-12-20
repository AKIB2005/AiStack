/* Copyright (c) 2023 shadcn. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import LoginCard from "@/registry/aistack/app-blocks/login-card";

/** The block is a full page: render it at 1200×750 and scale it down to fit the stage. */
export default function LoginCardDemo() {
  return (
    <div className="relative h-[350px] w-[560px] overflow-hidden rounded-lg border bg-background">
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: 1200, height: 750, transform: "scale(0.4667)" }}
      >
        <LoginCard />
      </div>
    </div>
  );
}
