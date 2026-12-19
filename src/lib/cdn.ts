/**
 * Cache headers for files rendered on first request (raw files, registry JSON,
 * element previews). Vercel's CDN keeps them until the next deploy, so each
 * one is computed once per deployment instead of at build time.
 */
export const CDN_CACHE = {
  "Cache-Control": "public, max-age=3600, s-maxage=31536000, stale-while-revalidate=86400",
} as const;

/**
 * Build only a sample of a long-tail route at build time. Cache Components
 * needs at least one param to validate the route; every other path is
 * rendered when first requested.
 */
export function buildSample<T>(params: T[]): T[] {
  return params.slice(0, 1);
}
