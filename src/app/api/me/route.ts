import { getDb } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { isAdminUser } from "@/lib/admin-identity";

/**
 * What the signed-in user has liked and saved, as "kind/slug" keys, plus any
 * extra account-menu links. Extra links come only from here, so nothing about
 * them ships in the public JavaScript.
 */
export async function GET() {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Not signed in." }, { status: 401 });
  const db = getDb();
  const [liked, saved] = await Promise.all([
    db.itemLike.where({ userId: user.id }).select("kind", "slug"),
    db.savedItem.where({ userId: user.id }).select("kind", "slug"),
  ]);
  const keys = (rows: { kind: string; slug: string }[]) => rows.map((r) => `${r.kind}/${r.slug}`);
  const links = isAdminUser(user as { email?: string; role?: string | null }) ? [{ href: "/admin", label: "Admin panel" }] : [];
  return Response.json({ liked: keys(liked), saved: keys(saved), links }, { headers: { "Cache-Control": "private, no-store" } });
}
