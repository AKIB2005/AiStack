import { getResource } from "@/content";
import { getDb } from "@/lib/db";
import { ItemRef } from "@/lib/item-schema";
import { getSessionUser } from "@/lib/session";

/** POST likes an item, DELETE removes the like, for the signed-in user. */

const unauthorized = () => Response.json({ error: "Sign in to like items." }, { status: 401 });

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return unauthorized();
  const parsed = ItemRef.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !(await getResource(parsed.data.kind, parsed.data.slug))) return Response.json({ error: "Unknown item." }, { status: 400 });
  await getDb().itemLike.create({ userId: user.id, ...parsed.data }).onConflictDoNothing();
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  const user = await getSessionUser();
  if (!user) return unauthorized();
  const parsed = ItemRef.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Unknown item." }, { status: 400 });
  await getDb().itemLike.where({ userId: user.id, ...parsed.data }).delete();
  return Response.json({ ok: true });
}
