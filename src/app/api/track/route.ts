import { z } from "zod";
import { getResource, KIND_IDS, type Kind } from "@/content";
import { pool } from "@/lib/db-pool";
import { getSessionUser } from "@/lib/session";

const Event = z.object({
  kind: z.enum(KIND_IDS as [Kind, ...Kind[]]),
  slug: z.string().min(1).max(200),
  type: z.enum(["view", "copy"]),
});

/**
 * Records what a signed-in user did with an item (view or copy) for the admin
 * panel. A repeat of the same event within 30 minutes is not stored again.
 */
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return new Response(null, { status: 204 });
  const parsed = Event.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !(await getResource(parsed.data.kind, parsed.data.slug))) return Response.json({ error: "Unknown item." }, { status: 400 });
  const { kind, slug, type } = parsed.data;
  await pool.query(
    `insert into item_event (user_id, kind, slug, type)
     select $1, $2, $3, $4
     where not exists (
       select 1 from item_event where user_id = $1 and kind = $2 and slug = $3 and type = $4 and created_at > now() - interval '30 minutes'
     )`,
    [user.id, kind, slug, type],
  );
  return new Response(null, { status: 204 });
}
