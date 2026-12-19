/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { Bot, Cloud, Code, Database, GitBranch, Globe, Mail, Zap } from "lucide-react"

import { OrbitingCircles } from "@/registry/aistack/fx/orbiting-circles"

export default function OrbitingCirclesDemo() {
  return (
    <div className="relative flex h-[360px] w-full max-w-xl flex-col items-center justify-center overflow-hidden">
      <span className="bg-primary text-primary-foreground flex size-14 items-center justify-center rounded-full">
        <Bot className="size-7" />
      </span>
      <OrbitingCircles iconSize={36} radius={140}>
        <Database />
        <Cloud />
        <GitBranch />
        <Mail />
        <Globe />
      </OrbitingCircles>
      <OrbitingCircles iconSize={28} radius={80} reverse speed={2}>
        <Code />
        <Zap />
        <Mail />
      </OrbitingCircles>
    </div>
  )
}
