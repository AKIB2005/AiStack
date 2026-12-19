/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import CommandButton from "@/registry/aistack/kits/command-button";

export default function CommandButtonDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex flex-wrap items-center justify-center gap-3">
              <CommandButton global={false} />
              <CommandButton shortcut="c">New issue</CommandButton>
              <CommandButton shortcut="shift+n">New project</CommandButton>
          </div>
    </div>
  );
}
