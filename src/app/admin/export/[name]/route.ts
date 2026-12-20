import { assertAdmin, audit, rows } from "@/lib/admin";
import { adminCatalog } from "../../resources/data";

/**
 * CSV and JSON exports for admins: /admin/export/<name>.
 * users, likes, saves, events, audit, resources, overrides, custom, or user?id=<id> (one person's data as JSON).
 */

function csv(data: Record<string, unknown>[]): string {
  if (!data.length) return "";
  const cols = Object.keys(data[0]);
  const cell = (v: unknown) => {
    const s = v == null ? "" : v instanceof Date ? v.toISOString() : Array.isArray(v) ? v.join("; ") : typeof v === "object" ? JSON.stringify(v) : String(v);
    // Quote everything that needs it; prefix formula characters so spreadsheets never run them.
    const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
    return /[",\n\r]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
  };
  return [cols.join(","), ...data.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\n") + "\n";
}

const QUERIES: Record<string, string> = {
  users: `select u.id, u.name, u.email, u.role, u.banned, u."banReason" as ban_reason, u."createdAt" as joined,
            (select string_agg("providerId", ',') from account a where a."userId" = u.id) as sign_in,
            (select max("updatedAt") from "session" s where s."userId" = u.id) as last_seen,
            (select count(*) from item_like l where l.user_id = u.id) as likes,
            (select count(*) from saved_item s where s.user_id = u.id) as saves,
            (select count(*) from item_event e where e.user_id = u.id and e.type = 'view') as views
          from "user" u order by u."createdAt"`,
  likes: `select l.created_at, l.kind, l.slug, u.email from item_like l join "user" u on u.id = l.user_id order by l.created_at`,
  saves: `select s.created_at, s.kind, s.slug, u.email from saved_item s join "user" u on u.id = s.user_id order by s.created_at`,
  events: `select e.created_at, e.type, e.kind, e.slug, u.email from item_event e join "user" u on u.id = e.user_id order by e.created_at`,
  audit: `select a.created_at, u.email as admin, a.action, a.target, a.meta from admin_audit a left join "user" u on u.id = a.actor_id order by a.created_at`,
  overrides: `select * from resource_override order by updated_at`,
  custom: `select * from custom_resource order by created_at`,
};

export async function GET(req: Request, { params }: RouteContext<"/admin/export/[name]">) {
  let admin;
  try {
    admin = await assertAdmin();
  } catch {
    return new Response("Not found", { status: 404 });
  }
  const { name } = await params;
  const stamp = new Date().toISOString().slice(0, 10);
  const headers = (type: string, file: string) => ({
    "Content-Type": type,
    "Content-Disposition": `attachment; filename="${file}"`,
    "Cache-Control": "no-store",
  });

  if (name === "user") {
    const id = new URL(req.url).searchParams.get("id") ?? "";
    const [user] = await rows<Record<string, unknown>>(`select id, name, email, image, role, banned, "banReason", "createdAt" from "user" where id = $1`, [id]);
    if (!user) return new Response("Not found", { status: 404 });
    const [accounts, sessions, likes, saves, events] = await Promise.all([
      rows(`select "providerId", "accountId", "createdAt" from account where "userId" = $1`, [id]),
      rows(`select "createdAt", "updatedAt", "expiresAt", "ipAddress", "userAgent" from "session" where "userId" = $1`, [id]),
      rows(`select kind, slug, created_at from item_like where user_id = $1 order by created_at`, [id]),
      rows(`select kind, slug, created_at from saved_item where user_id = $1 order by created_at`, [id]),
      rows(`select type, kind, slug, created_at from item_event where user_id = $1 order by created_at`, [id]),
    ]);
    await audit(admin, "data.export", `user ${user.email}`);
    return new Response(JSON.stringify({ exportedAt: new Date().toISOString(), user, accounts, sessions, likes, saves, events }, null, 2), {
      headers: headers("application/json; charset=utf-8", `aistack-user-${id}-${stamp}.json`),
    });
  }

  let data: Record<string, unknown>[];
  if (name === "resources") {
    data = (await adminCatalog()).map((i) => ({
      kind: i.kind,
      slug: i.slug,
      title: i.title,
      category: i.category,
      status: i.draft ? "draft" : i.hidden ? "hidden" : "live",
      added_here: i.custom,
      edited: i.edited,
      featured: i.featured,
      views: i.views,
      copies: i.copies,
      likes: i.likes,
      saves: i.saves,
      url: `/${i.kind}/${i.slug}`,
    }));
  } else if (QUERIES[name]) {
    data = await rows<Record<string, unknown>>(QUERIES[name]);
  } else {
    return new Response("Unknown export", { status: 404 });
  }
  await audit(admin, "data.export", name, { rows: data.length });
  return new Response(csv(data), { headers: headers("text/csv; charset=utf-8", `aistack-${name}-${stamp}.csv`) });
}
