"use client";

import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const GOOGLE = (
  <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
    <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
    <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
  </svg>
);

const GITHUB = (
  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
    <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.8 18.3 5.1 18.3 5.1c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

/** The two ways in: Google and GitHub. Lands on /welcome, which routes the admin to /admin and others to ?next=. */
export function SignInButtons() {
  const params = useSearchParams();
  const next = params.get("next");
  // /welcome sends the admin account to the admin panel and everyone else back to ?next= (or home).
  const callbackURL = next && next.startsWith("/") && !next.startsWith("//") ? `/welcome?next=${encodeURIComponent(next)}` : "/welcome";
  const [busy, setBusy] = useState<"google" | "github" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function signIn(provider: "google" | "github") {
    setBusy(provider);
    setError(null);
    const res = await authClient.signIn.social({ provider, callbackURL }).catch((e: unknown) => ({ error: { message: String(e) } }));
    if (res && "error" in res && res.error) {
      setError("Sign-in didn’t start. Please try again in a moment.");
      setBusy(null);
    }
  }

  const btn =
    "flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-line bg-surface text-[15px] font-semibold transition hover:border-subtle hover:bg-surface-2 disabled:opacity-60";

  return (
    <div className="space-y-3">
      <button type="button" className={btn} onClick={() => signIn("google")} disabled={busy !== null}>
        {busy === "google" ? <Loader2 className="size-5 animate-spin" /> : GOOGLE}
        Continue with Google
      </button>
      <button type="button" className={btn} onClick={() => signIn("github")} disabled={busy !== null}>
        {busy === "github" ? <Loader2 className="size-5 animate-spin" /> : GITHUB}
        Continue with GitHub
      </button>
      {error && (
        <p role="alert" className="text-center text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
