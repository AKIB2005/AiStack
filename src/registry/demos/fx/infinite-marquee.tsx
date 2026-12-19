/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { cn } from "@/lib/utils"
import { Marquee } from "@/registry/aistack/fx/infinite-marquee"

const reviews = [
  { name: "Priya N.", username: "@priya", body: "Dropped it into our landing page in five minutes. Looks great.", color: "#6366f1" },
  { name: "Tom B.", username: "@tomb", body: "Finally a marquee that pauses on hover and respects reduced motion.", color: "#ec4899" },
  { name: "Lena K.", username: "@lenak", body: "We use it for our logo wall and the testimonials row.", color: "#22c55e" },
  { name: "Omar S.", username: "@omar", body: "The vertical mode made our changelog sidebar so much nicer.", color: "#f97316" },
  { name: "Sara M.", username: "@saram", body: "Tiny, no dependencies, and easy to theme with Tailwind.", color: "#0ea5e9" },
  { name: "Ken W.", username: "@kenw", body: "Our agent added it for us from the registry. Zero edits needed.", color: "#a855f7" },
]

const firstRow = reviews.slice(0, reviews.length / 2)
const secondRow = reviews.slice(reviews.length / 2)

function ReviewCard({ name, username, body, color }: (typeof reviews)[number]) {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <span
          className="flex size-8 items-center justify-center rounded-full text-xs font-semibold text-white"
          style={{ backgroundColor: color }}
        >
          {name.slice(0, 1)}
        </span>
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">{name}</figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  )
}

export default function MarqueeDemo() {
  return (
    <div className="relative flex w-full max-w-xl flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l" />
    </div>
  )
}
