import { pool } from "@/lib/db-pool";
import { getSessionUser } from "@/lib/session";

/**
 * Real like and save counts for every item that has any, as
 * { "kind/slug": [likes, saves] }. Sparse, so it stays small; cached briefly.
 */
export async function GET() {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Not signed in." }, { status: 401 });
  const { rows } = await pool.query<{ key: string; likes: string; saves: string }>(`
    select key, sum(likes) as likes, sum(saves) as saves from (
      select kind || '/' || slug as key, count(*) as likes, 0 as saves from item_like group by kind, slug
      union all
      select kind || '/' || slug as key, 0 as likes, count(*) as saves from saved_item group by kind, slug
    ) t group by key`);
  const counts: Record<string, [number, number]> = {};
  for (const r of rows) counts[r.key] = [Number(r.likes), Number(r.saves)];
  return Response.json({ counts }, { headers: { "Cache-Control": "private, max-age=30" } });
}
