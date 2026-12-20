"use client";

import ShaderTint, {
  type ShaderTintItem,
} from "@/registry/aistack/smooth/shader-tint";
import { Flame, Leaf, Sparkles, Waves } from "lucide-react";
import { useTheme } from "next-themes";

const ITEMS: ShaderTintItem[] = [
  { id: "spark", label: "Spark", mark: <Sparkles className="size-5" />, palette: ["#ff7a59", "#ff4fa3", "#8b5cf6"] },
  { id: "flame", label: "Flame", mark: <Flame className="size-5" />, palette: ["#ffb020", "#ff5a36", "#e0368a"] },
  { id: "wave", label: "Wave", mark: <Waves className="size-5" />, palette: ["#335cff", "#3fb6ff", "#7c5cff"] },
  { id: "leaf", label: "Leaf", mark: <Leaf className="size-5" />, palette: ["#2fd5a0", "#9be15d", "#3aa0ff"] },
];

export default function ShaderTintDemo() {
  const { resolvedTheme } = useTheme();
  return (
    <div className="grid min-h-64 place-items-center px-4">
      <ShaderTint dark={resolvedTheme === "dark"} items={ITEMS} />
    </div>
  );
}
