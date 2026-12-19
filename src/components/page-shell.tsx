import { LeftSidebar } from "./left-sidebar";
import { cn } from "@/lib/utils";

/** The three-column dev.to frame: left rail, main column, optional right rail. */
export function PageShell({ children, right, className }: { children: React.ReactNode; right?: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-[1320px] gap-4 px-3 py-4 sm:px-4",
        right ? "lg:grid-cols-[240px_1fr] xl:grid-cols-[240px_1fr_320px]" : "lg:grid-cols-[240px_1fr]",
        className,
      )}
    >
      <LeftSidebar className="sticky top-[4.5rem] hidden max-h-[calc(100vh-5rem)] overflow-y-auto scrollbar-thin lg:block" />
      <main id="main" className="min-w-0">
        {children}
      </main>
      {right && <div className="hidden xl:block">{right}</div>}
    </div>
  );
}
