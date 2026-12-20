/**
 * Cache headers for files rendered on first request (raw files, registry JSON,
 * element previews). The CDN keeps them for 10 minutes, so an item an admin
 * hides or edits stops being served within that time.
 */
export const CDN_CACHE = {
  "Cache-Control": "public, max-age=300, s-maxage=600, stale-while-revalidate=600",
} as const;

/**
 * Build only a sample of a long-tail route at build time. Cache Components
 * needs at least one param to validate the route; every other path is
 * rendered when first requested.
 */
export function buildSample<T>(params: T[]): T[] {
  return params.slice(0, 1);
}
