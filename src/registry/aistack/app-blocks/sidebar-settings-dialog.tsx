/* Copyright (c) 2023 shadcn. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import {
  SettingsDialog,
  SettingsPanel,
} from "@/registry/aistack/app-blocks/sidebar-settings-dialog-settings-dialog"

export default function Page() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-muted/40 p-6">
      <div className="w-full max-w-[800px] overflow-hidden rounded-lg border bg-background shadow-lg">
        <SettingsPanel />
      </div>
      <SettingsDialog />
    </div>
  )
}
