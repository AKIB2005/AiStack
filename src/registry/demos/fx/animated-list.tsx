/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { cn } from "@/lib/utils"
import { AnimatedList } from "@/registry/aistack/fx/animated-list"

interface Item {
  name: string
  description: string
  icon: string
  color: string
  time: string
}

const base: Item[] = [
  { name: "Payment received", description: "$240 from Northwind", time: "15m ago", icon: "💸", color: "#00C9A7" },
  { name: "User signed up", description: "maya@example.com", time: "10m ago", icon: "👤", color: "#FFB800" },
  { name: "New message", description: "Can we move the demo to 3pm?", time: "5m ago", icon: "💬", color: "#FF3D71" },
  { name: "Deploy finished", description: "main · 14s", time: "2m ago", icon: "🚀", color: "#1E86FF" },
]

const notifications = Array.from({ length: 10 }, () => base).flat()

function Notification({ name, description, icon, color, time }: Item) {
  return (
    <figure
      className={cn(
        "relative mx-auto min-h-fit w-full max-w-[400px] cursor-pointer overflow-hidden rounded-2xl p-4",
        "transition-all duration-200 ease-in-out hover:scale-[103%]",
        "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        "transform-gpu dark:bg-transparent dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)]"
      )}
    >
      <div className="flex flex-row items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-2xl" style={{ backgroundColor: color }}>
          <span className="text-lg">{icon}</span>
        </div>
        <div className="flex flex-col overflow-hidden">
          <figcaption className="flex flex-row items-center font-medium whitespace-pre dark:text-white">
            <span className="text-sm sm:text-base">{name}</span>
            <span className="mx-1">·</span>
            <span className="text-xs text-gray-500">{time}</span>
          </figcaption>
          <p className="text-sm font-normal dark:text-white/60">{description}</p>
        </div>
      </div>
    </figure>
  )
}

export default function AnimatedListDemo() {
  return (
    <div className="relative flex h-[360px] w-full max-w-md flex-col overflow-hidden p-2">
      <AnimatedList>
        {notifications.map((item, idx) => (
          <Notification {...item} key={idx} />
        ))}
      </AnimatedList>
      <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t" />
    </div>
  )
}
