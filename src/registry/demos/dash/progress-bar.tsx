/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useEffect, useState } from "react";

import { ProgressBar } from "@/registry/aistack/dash/progress-bar";

export default function ProgressBarDemo() {
  const [value, setValue] = useState(24);
  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 8 : v + 8)), 900);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="w-full max-w-sm space-y-5 rounded-xl border border-border bg-background p-6">
      <div>
        <p className="mb-2 text-sm text-muted-foreground">Uploading assets</p>
        <ProgressBar value={value} label={`${value}%`} showAnimation />
      </div>
      <div>
        <p className="mb-2 text-sm text-muted-foreground">Monthly budget</p>
        <ProgressBar value={86} variant="warning" label="86%" />
      </div>
      <div>
        <p className="mb-2 text-sm text-muted-foreground">Onboarding done</p>
        <ProgressBar value={100} variant="success" label="100%" />
      </div>
      <div>
        <p className="mb-2 text-sm text-muted-foreground">Storage quota</p>
        <ProgressBar value={97} variant="error" label="97%" />
      </div>
    </div>
  );
}
