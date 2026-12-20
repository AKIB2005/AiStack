/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useState } from "react";

import { ThemeSwitcher } from "@/registry/aistack/forge/theme-switcher";

export default function ThemeSwitcherDemo() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  return (
    <div className="flex flex-col items-center gap-3">
      <ThemeSwitcher defaultValue="system" onChange={setTheme} value={theme} />
      <p className="text-sm text-muted-foreground">
        Theme: <span className="font-medium text-foreground">{theme}</span>
      </p>
    </div>
  );
}
