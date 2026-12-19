"use client";

import { Activity, Component, HomeIcon, Mail, Package, ScrollText, SunMoon } from "lucide-react";
import { Dock, DockIcon, DockItem, DockLabel } from "@/registry/aistack/motion/dock-magnifying";

const ITEMS = [
  { title: "Home", icon: HomeIcon },
  { title: "Products", icon: Package },
  { title: "Components", icon: Component },
  { title: "Activity", icon: Activity },
  { title: "Changelog", icon: ScrollText },
  { title: "Email", icon: Mail },
  { title: "Theme", icon: SunMoon },
];

export default function DockMagnifyingDemo() {
  return (
    <div className="relative flex h-[260px] w-full items-end justify-center">
      <Dock className="items-end pb-3">
        {ITEMS.map(({ title, icon: Icon }) => (
          <DockItem key={title} className="aspect-square rounded-full bg-gray-200 dark:bg-neutral-800">
            <DockLabel>{title}</DockLabel>
            <DockIcon>
              <Icon className="h-full w-full text-neutral-600 dark:text-neutral-300" />
            </DockIcon>
          </DockItem>
        ))}
      </Dock>
    </div>
  );
}
