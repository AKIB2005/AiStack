/* Copyright (c) 2023 shadcn. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import { AppSidebar } from "@/registry/aistack/app-blocks/admin-dashboard-app-sidebar"
import { ChartAreaInteractive } from "@/registry/aistack/app-blocks/admin-dashboard-chart-area-interactive"
import { DataTable } from "@/registry/aistack/app-blocks/admin-dashboard-data-table"
import { SectionCards } from "@/registry/aistack/app-blocks/admin-dashboard-section-cards"
import { SiteHeader } from "@/registry/aistack/app-blocks/admin-dashboard-site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

import { dashboardRows as data } from "@/registry/aistack/app-blocks/admin-dashboard-data"

export default function Page() {
  return (
    <SidebarProvider className="relative h-full min-h-0 overflow-hidden [&_[data-slot=sidebar-container]]:absolute [&_[data-slot=sidebar-container]]:h-full [&_[data-slot=sidebar-inset]]:min-h-0 [&_[data-slot=sidebar-inset]]:overflow-y-auto"
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              <div className="px-4 lg:px-6">
                <ChartAreaInteractive />
              </div>
              <DataTable data={data} />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
