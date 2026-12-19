"use client";

import { Bell, Home, Search, User } from "lucide-react";
import AnimatedDock from "@/registry/aistack/anim/glass-dock";

const dockItems = [
  { title: "Home", icon: <Home />, href: "/" },
  { title: "Search", icon: <Search />, href: "/search" },
  { title: "Notifications", icon: <Bell />, href: "/notifications" },
  { title: "Profile", icon: <User />, href: "/profile" },
];

export default function GlassDockDemo() {
  return (
    <div className="relative flex h-60 w-full items-center justify-center">
      <AnimatedDock
        items={dockItems}
        largeClassName="max-w-lg"
        smallClassName="w-full"
      />
    </div>
  );
}
