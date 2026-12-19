"use client";

import { Code, List, SquaresFour } from "@phosphor-icons/react";
import GooeyTabs from "@/registry/aistack/anim/gooey-tabs";

export default function GooeyTabsDemo() {
  return (
    <GooeyTabs defaultActiveIndex={2}>
      <GooeyTabs.List>
        <GooeyTabs.Tab
          color="bg-zinc-600 hover:bg-zinc-700 active:bg-zinc-900"
          label="API"
        >
          <GooeyTabs.Icon>
            <Code weight="duotone" aria-hidden />
          </GooeyTabs.Icon>
          <GooeyTabs.Label>API</GooeyTabs.Label>
        </GooeyTabs.Tab>
        <GooeyTabs.Tab
          color="bg-zinc-600 hover:bg-zinc-700 active:bg-zinc-900"
          label="Docs"
        >
          <GooeyTabs.Icon>
            <List weight="duotone" aria-hidden />
          </GooeyTabs.Icon>
          <GooeyTabs.Label>Docs</GooeyTabs.Label>
        </GooeyTabs.Tab>
        <GooeyTabs.Tab
          color="bg-violet-600 hover:bg-violet-700 active:bg-violet-900"
          label="Components"
        >
          <GooeyTabs.Icon>
            <SquaresFour weight="duotone" aria-hidden />
          </GooeyTabs.Icon>
          <GooeyTabs.Label>Components</GooeyTabs.Label>
        </GooeyTabs.Tab>
      </GooeyTabs.List>
    </GooeyTabs>
  );
}
