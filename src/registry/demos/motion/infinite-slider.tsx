"use client";

import { InfiniteSlider } from "@/registry/aistack/motion/infinite-slider";

const COVERS = [
  { title: "Night Drive", tone: "from-indigo-500 to-purple-600" },
  { title: "Low Tide", tone: "from-cyan-400 to-blue-600" },
  { title: "Ember", tone: "from-orange-400 to-rose-600" },
  { title: "Moss", tone: "from-lime-400 to-emerald-600" },
  { title: "Static", tone: "from-zinc-400 to-zinc-700" },
  { title: "Sunday", tone: "from-amber-200 to-pink-400" },
];

export default function InfiniteSliderDemo() {
  return (
    <div className="w-full max-w-lg">
      <InfiniteSlider speedOnHover={20} gap={24}>
        {COVERS.map((cover) => (
          <div
            key={cover.title}
            className={`flex aspect-square w-[120px] items-end rounded-[6px] bg-gradient-to-br p-2 text-xs font-medium text-white ${cover.tone}`}
          >
            {cover.title}
          </div>
        ))}
      </InfiniteSlider>
    </div>
  );
}
