import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import { isAdminUser } from "@/lib/admin-identity";

/**
 * Where sign-in lands: the admin account goes to the admin panel, everyone
 * else to the page they came from (?next=) or the home feed.
 */
export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers }).catch(() => null);
  if (!session) return NextResponse.redirect(new URL("/login", request.url));
  const next = request.nextUrl.searchParams.get("next");
  const safe = next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/admin") ? next : "/home";
  const to = isAdminUser(session.user as { email?: string; role?: string | null }) ? "/admin" : safe;
  return NextResponse.redirect(new URL(to, request.url), { headers: { "Cache-Control": "private, no-store" } });
}
