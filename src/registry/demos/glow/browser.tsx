"use client";

import { Browser } from "@/registry/aistack/glow/browser";

export function BrowserDemo() {
  return (
    <div className="h-full">
      <Browser initialUrl="https://aistack.dev" loadingDuration={1500} />
    </div>
  );
}

export default BrowserDemo;
