"use client";

import { Marquee } from "@/registry/aistack/glow/marquee-scroller";

const reviews = [
  { name: "Priya S.", text: "Dropped three components in before lunch." },
  { name: "Marco L.", text: "The animations feel native, not bolted on." },
  { name: "Ana R.", text: "Our landing page finally looks designed." },
  { name: "Jonas K.", text: "My agent installs them with one command." },
  { name: "Lea M.", text: "Dark mode just worked out of the box." },
];

function Review({ name, text }: { name: string; text: string }) {
  return (
    <figure className="bg-card w-56 rounded-xl border p-4">
      <div className="flex items-center gap-2">
        <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-full text-xs font-semibold">
          {name[0]}
        </span>
        <figcaption className="text-sm font-medium">{name}</figcaption>
      </div>
      <blockquote className="text-muted-foreground mt-2 text-sm">
        {text}
      </blockquote>
    </figure>
  );
}

export default function MarqueeScrollerDemo() {
  return (
    <div className="relative flex w-full max-w-xl flex-col overflow-hidden">
      <Marquee pauseOnHover className="[--duration:25s]">
        {reviews.map((r) => (
          <Review key={r.name} {...r} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:25s]">
        {reviews.map((r) => (
          <Review key={r.name} {...r} />
        ))}
      </Marquee>
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l" />
    </div>
  );
}
