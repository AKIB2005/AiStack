/* Copyright (c) 2023 shadcn. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import { AppSidebar } from "@/registry/aistack/app-blocks/sidebar-sticky-header-app-sidebar"
import { SiteHeader } from "@/registry/aistack/app-blocks/sidebar-sticky-header-site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

export const description = "A sidebar with a header and a search form."

export default function Page() {
  return (
    <div className="h-full [--header-height:calc(--spacing(14))]">
      <SidebarProvider className="flex flex-col relative h-full min-h-0 overflow-hidden [&_[data-slot=sidebar-container]]:absolute [&_[data-slot=sidebar-container]]:h-full [&_[data-slot=sidebar-inset]]:min-h-0 [&_[data-slot=sidebar-inset]]:overflow-y-auto">
        <SiteHeader />
        <div className="flex min-h-0 flex-1">
          <AppSidebar />
          <SidebarInset>
            <div className="flex flex-1 flex-col gap-4 p-4">
              <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                <div className="aspect-video rounded-xl bg-muted/50" />
                <div className="aspect-video rounded-xl bg-muted/50" />
                <div className="aspect-video rounded-xl bg-muted/50" />
              </div>
              <div className="min-h-[480px] flex-1 rounded-xl bg-muted/50 md:min-h-min" />
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  )
}
