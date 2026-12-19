/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import {
  Bot,
  Braces,
  Cloud,
  Code,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Package,
  Palette,
  Rocket,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react"

import { IconCloud } from "@/registry/aistack/fx/icon-cloud"

const COLORS = ["#6366f1", "#ec4899", "#22c55e", "#f97316", "#0ea5e9", "#a855f7", "#14b8a6", "#eab308"]
const ICONS = [Bot, Braces, Cloud, Code, Cpu, Database, FileCode, GitBranch, Globe, Layers, Lock, Package, Palette, Rocket, Server, Shield, Sparkles, Terminal, Workflow, Zap]

// Icons are rendered to canvas, so give each one an explicit color.
const icons = ICONS.map((Icon, i) => <Icon key={i} size={40} color={COLORS[i % COLORS.length]} strokeWidth={2} />)

export default function IconCloudDemo() {
  return (
    <div className="relative flex size-full max-h-[380px] items-center justify-center overflow-hidden">
      <IconCloud icons={icons} />
    </div>
  )
}
