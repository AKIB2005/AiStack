import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/**
 * The website requires sign-in. Public: the landing page, sign-in, auth API,
 * and machine endpoints that installs and agents rely on (MCP, registry JSON,
 * raw files, previews, OG images, llms.txt). Social-media crawlers may read
 * item pages so shared links unfurl with a preview.
 *
 * This is an optimistic check (cookie present); API routes verify the session.
 */
const PUBLIC_PREFIXES = ["/api/", "/r/", "/raw/", "/preview/", "/og", "/llms.txt", "/search-index.json"];
const PUBLIC_PAGES = new Set(["/", "/login"]);
const LINK_PREVIEW_BOTS =
  /(facebookexternalhit|facebot|twitterbot|linkedinbot|slackbot|slack-imgproxy|discordbot|whatsapp|telegrambot|skypeuripreview|pinterest|redditbot|embedly|iframely|applebot|googlebot|bingbot|duckduckbot|vkshare|w3c_validator|mastodon|bluesky|cardyb)/i;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const signedIn = Boolean(getSessionCookie(request));

  if (pathname === "/login" && signedIn) return NextResponse.redirect(new URL("/home", request.url));
  if (PUBLIC_PAGES.has(pathname) || PUBLIC_PREFIXES.some((p) => pathname.startsWith(p))) return NextResponse.next();
  if (signedIn) return NextResponse.next();
  if (LINK_PREVIEW_BOTS.test(request.headers.get("user-agent") ?? "")) return NextResponse.next();

  const login = new URL("/login", request.url);
  login.searchParams.set("next", `${pathname}${search}`);
  return NextResponse.redirect(login);
}

export const config = {
  // Everything except Next internals and files with an extension (icons, images, fonts).
  matcher: ["/((?!_next/static|_next/image|.*\\.[a-zA-Z0-9]+$).*)", "/llms.txt", "/search-index.json"],
};
