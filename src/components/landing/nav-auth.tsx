"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

/** "Sign in / Get started" for visitors, "Open AiStack" once signed in. */
export function NavAuth() {
  const { data, isPending } = authClient.useSession();
  if (isPending) return <div className="h-10 w-40" />;
  if (data) {
    return (
      <Link href="/home" className="inline-flex h-10 items-center rounded-xl bg-fg px-4 text-sm font-semibold text-bg transition hover:opacity-90">
        Open AiStack
      </Link>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <Link href="/login" className="hidden h-10 items-center rounded-xl px-3 text-sm font-semibold text-fg hover:bg-surface-2 sm:inline-flex">
        Sign in
      </Link>
      <Link href="/login" className="inline-flex h-10 items-center rounded-xl bg-fg px-4 text-sm font-semibold text-bg transition hover:opacity-90">
        Get started
      </Link>
    </div>
  );
}
