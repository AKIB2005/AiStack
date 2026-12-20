import { searchIndex } from "@/content";

/** Compact index for the Cmd+K palette, fetched the first time it opens. */
export async function GET() {
  return Response.json(await searchIndex(), { headers: { "Cache-Control": "public, max-age=3600" } });
}
