/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import ProfileDropdown from "@/registry/aistack/kits/profile-dropdown";

export default function ProfileDropdownDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex h-[380px] w-full items-start justify-center pt-6">
              <ProfileDropdown />
          </div>
    </div>
  );
}
