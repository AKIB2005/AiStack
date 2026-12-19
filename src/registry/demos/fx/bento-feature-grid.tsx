/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { BellIcon, CalendarIcon, FileTextIcon, Share2Icon } from "lucide-react"

import { BentoCard, BentoGrid } from "@/registry/aistack/fx/bento-feature-grid"

const features = [
  {
    Icon: FileTextIcon,
    name: "Autosave",
    description: "Every keystroke is saved and versioned.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: <div className="absolute inset-0 bg-linear-to-br from-sky-500/20 to-transparent" />,
  },
  {
    Icon: BellIcon,
    name: "Notifications",
    description: "Know the moment an agent needs you.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: <div className="absolute inset-0 bg-linear-to-br from-fuchsia-500/20 to-transparent" />,
  },
  {
    Icon: Share2Icon,
    name: "Integrations",
    description: "Connect 100+ tools in a few clicks.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: <div className="absolute inset-0 bg-linear-to-br from-emerald-500/20 to-transparent" />,
  },
  {
    Icon: CalendarIcon,
    name: "Scheduling",
    description: "Run jobs on a timetable.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: <div className="absolute inset-0 bg-linear-to-br from-orange-500/20 to-transparent" />,
  },
]

export default function BentoDemo() {
  return (
    <BentoGrid className="w-full max-w-xl auto-rows-[10rem]">
      {features.map((feature) => (
        <BentoCard key={feature.name} {...feature} />
      ))}
    </BentoGrid>
  )
}
