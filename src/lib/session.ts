import { headers } from "next/headers";
import { getSessionCookie } from "better-auth/cookies";
import { auth } from "./auth";

/** The signed-in user for this request, or null. Skips the database when there is no session cookie. */
export async function getSessionUser() {
  const h = await headers();
  if (!getSessionCookie(h)) return null;
  const session = await auth.api.getSession({ headers: h });
  return session?.user ?? null;
}
