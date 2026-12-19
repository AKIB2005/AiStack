"use client";

import {
  Airplay,
  BarChart,
  Cloud,
  Earth,
  GitCommit,
  GitGraph,
  Heart,
  Map,
} from "lucide-react";
import Marquee from "@/registry/aistack/anim/marquee";

const Content = () => {
  return (
    <>
      {[
        {
          icons: [BarChart, GitGraph],
          content: "What's the stock price of Tesla?",
        },
        {
          icons: [Airplay],
          content: "Play the next episode of The Office",
        },
        {
          icons: [Map, Earth],
          content: "Show me the nearest coffee shop",
        },
        {
          icons: [Cloud],
          content: "What's the weather like in Kathmandu?",
        },
        {
          icons: [Heart, GitCommit],
          content: "Remind me to call mom",
        },
      ].map((item) => (
        <div
          className="flex h-40 w-60 flex-1 flex-col justify-between rounded-xl border border-foreground/10 bg-foreground/[0.07] p-4 text-card-foreground"
          key={`item-${item.content}`}
        >
          <div className="flex flex-row gap-2 text-muted-foreground">
            {item.icons.map((Icon, index) => (
              <Icon key={`icon-${index}`} size={20} />
            ))}
          </div>
          <div className="text-[15px] font-medium">{item.content}</div>
        </div>
      ))}
    </>
  );
};

export default function MarqueeDemo() {
  return (
    <div className="relative flex h-full max-h-96 min-h-72 w-full min-w-72 items-center justify-center overflow-hidden rounded-xl bg-background">
      <Marquee
        vertical={false}
        repeat={5}
        reverse={false}
        pauseOnHover
        applyMask
        className="items-center"
      >
        <Content />
      </Marquee>
    </div>
  );
}
