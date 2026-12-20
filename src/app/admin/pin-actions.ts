"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { audit, PIN_COOKIE, PIN_HOURS, PIN_LOCK_MINUTES, PIN_MAX_TRIES, pinMatches, pinToken, recentPinFailures, requireAdminAccount } from "@/lib/admin";

export type UnlockState = { error?: string; locked?: boolean } | null;

/** Checks the admin PIN. Five wrong tries lock the panel for 15 minutes. */
export async function unlockAdmin(_prev: UnlockState, form: FormData): Promise<UnlockState> {
  const admin = await requireAdminAccount();
  if (!process.env.ADMIN_PIN) return { error: "The admin PIN isn't set up on the server yet (ADMIN_PIN).", locked: true };
  const { n } = await recentPinFailures(admin.id);
  if (n >= PIN_MAX_TRIES) return { error: `Too many wrong tries. Try again in ${PIN_LOCK_MINUTES} minutes.`, locked: true };

  const pin = String(form.get("pin") ?? "").trim();
  if (!pinMatches(pin)) {
    await audit(admin, "admin.pin-failed", null);
    const left = PIN_MAX_TRIES - n - 1;
    return left > 0
      ? { error: `Wrong PIN. ${left} ${left === 1 ? "try" : "tries"} left.` }
      : { error: `Wrong PIN. The panel is locked for ${PIN_LOCK_MINUTES} minutes.`, locked: true };
  }

  await audit(admin, "admin.pin-ok", null);
  (await cookies()).set(PIN_COOKIE, pinToken(admin.id), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: PIN_HOURS * 3600,
  });
  redirect("/admin");
}

/** Forget the PIN on this browser. */
export async function lockAdmin() {
  (await cookies()).delete(PIN_COOKIE);
  redirect("/admin/unlock");
}
