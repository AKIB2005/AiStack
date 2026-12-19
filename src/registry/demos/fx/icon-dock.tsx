/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import Link from "next/link"
import { CalendarIcon, GitBranchIcon, HomeIcon, MailIcon, PencilIcon, UsersIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Dock, DockIcon } from "@/registry/aistack/fx/icon-dock"

const ITEMS = [
  { href: "#", icon: HomeIcon, label: "Home" },
  { href: "#", icon: PencilIcon, label: "Blog" },
  { href: "#", icon: CalendarIcon, label: "Calendar" },
]

const SOCIAL = [
  { href: "#", icon: GitBranchIcon, label: "Repository" },
  { href: "#", icon: UsersIcon, label: "Team" },
  { href: "#", icon: MailIcon, label: "Send email" },
]

function DockLink({ href, icon: Icon, label }: (typeof ITEMS)[number]) {
  return (
    <DockIcon>
      <Tooltip>
        <TooltipTrigger asChild>
          <Link href={href} aria-label={label} className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-12 rounded-full")}>
            <Icon className="size-4" />
          </Link>
        </TooltipTrigger>
        <TooltipContent>
          <p>{label}</p>
        </TooltipContent>
      </Tooltip>
    </DockIcon>
  )
}

export default function DockDemo() {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <p className="text-muted-foreground text-sm">Move your pointer across the dock</p>
      <TooltipProvider>
        <Dock direction="middle">
          {ITEMS.map((item) => (
            <DockLink key={item.label} {...item} />
          ))}
          <Separator orientation="vertical" className="h-full" />
          {SOCIAL.map((item) => (
            <DockLink key={item.label} {...item} />
          ))}
        </Dock>
      </TooltipProvider>
    </div>
  )
}
