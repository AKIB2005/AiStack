"use client";

import NavTabs from "@/registry/aistack/anim/hover-nav-tabs";

export default function HoverNavTabsDemo() {
  return (
    <NavTabs
      tabs={["Profile", "Search", "About Us", "Contact Us", "Settings"]}
    />
  );
}
