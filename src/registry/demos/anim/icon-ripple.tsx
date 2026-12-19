"use client";

import { Mic } from "lucide-react";
import IconRipple from "@/registry/aistack/anim/icon-ripple";

export default function IconRippleDemo() {
  return (
    <IconRipple
      icon={Mic}
      iconSize={24}
      iconColor="var(--muted-foreground)"
      borderColor="var(--border)"
      inset="10px"
    />
  );
}
