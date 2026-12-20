import type { Metadata } from "next";
import { Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";
import { AdminNav, AdminTopBar } from "./_components/nav";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · AiStack Admin" },
  robots: { index: false, follow: false },
};

/**
 * The admin app: its own chrome, separate from the public site. Every page
 * checks the admin role itself (requireAdmin); non-admins get a 404.
 */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen bg-bg">
      <Suspense fallback={<aside className="hidden w-60 shrink-0 border-r border-line bg-surface lg:block" />}>
        <AdminNav />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <Suspense fallback={<div className="h-14 border-b border-line bg-surface" />}>
          <AdminTopBar />
        </Suspense>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        </main>
      </div>
      <Toaster richColors position="bottom-right" />
    </div>
  );
}

function PageSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-surface-2" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl border border-line bg-surface" />
        ))}
      </div>
      <div className="h-80 animate-pulse rounded-xl border border-line bg-surface" />
    </div>
  );
}
