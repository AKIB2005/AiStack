import { z } from "zod";
import { getResource, KIND_IDS, type Kind } from "@/content";
import { getDb } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

/** The signed-in user's saved items: GET lists, POST saves, DELETE removes. */

const Item = z.object({
  kind: z.enum(KIND_IDS as [Kind, ...Kind[]]),
  slug: z.string().min(1).max(200),
});

const unauthorized = () => Response.json({ error: "Sign in to save items." }, { status: 401 });

export async function GET() {
  const user = await getSessionUser();
  if (!user) return unauthorized();
  const rows = await getDb().savedItem.where({ userId: user.id }).select("kind", "slug").order({ createdAt: "DESC" });
  return Response.json({ items: rows }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return unauthorized();
  const parsed = Item.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !(await getResource(parsed.data.kind, parsed.data.slug))) {
    return Response.json({ error: "Unknown item." }, { status: 400 });
  }
  await getDb()
    .savedItem.create({ userId: user.id, ...parsed.data })
    .onConflictDoNothing();
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  const user = await getSessionUser();
  if (!user) return unauthorized();
  const parsed = Item.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Unknown item." }, { status: 400 });
  await getDb().savedItem.where({ userId: user.id, ...parsed.data }).delete();
  return Response.json({ ok: true });
}
