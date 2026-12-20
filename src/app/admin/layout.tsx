import type { Metadata } from "next";
import { Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";
import { SiteFooter } from "@/components/site-footer";
import { AdminHeader, AdminRail } from "./_components/nav";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · AiStack Admin" },
  robots: { index: false, follow: false },
};

/**
 * The admin app, in the same frame as the public site (header, left rail,
 * 1320px column) so both look and feel the same. Every page checks the admin
 * role itself (requireAdmin); non-admins get a 404.
 */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <Suspense fallback={<div className="sticky top-0 z-40 h-16 border-b border-line bg-surface/85" />}>
        <AdminHeader />
      </Suspense>
      <div className="flex-1">
        <div className="mx-auto grid max-w-[1320px] gap-4 px-3 py-4 sm:px-4 lg:grid-cols-[240px_1fr]">
          <Suspense fallback={<div className="hidden lg:block" />}>
            <AdminRail className="sticky top-[4.5rem] hidden max-h-[calc(100vh-5rem)] self-start overflow-y-auto lg:block" />
          </Suspense>
          <main id="main" className="min-w-0">
            <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
          </main>
        </div>
      </div>
      <SiteFooter />
      <Toaster richColors position="bottom-right" />
    </>
  );
}

function PageSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading">
      <div className="h-28 animate-pulse rounded-xl border border-line bg-surface" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-72 animate-pulse rounded-xl border border-line bg-surface" />
        ))}
      </div>
    </div>
  );
}
