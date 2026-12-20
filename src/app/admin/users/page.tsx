import Link from "next/link";
import { requireAdmin, rows, one } from "@/lib/admin";
import { Badge } from "../_components/fields";
import { ago, Avatar, Empty, PageHeader, Panel, Pager } from "../_components/ui";
import { UserFilters } from "./user-filters";

export const metadata = { title: "Users" };

const PER_PAGE = 50;
const SORTS: Record<string, string> = {
  newest: `"createdAt" desc`,
  active: `last_seen desc nulls last`,
  engaged: `(views + likes + saves) desc, "createdAt" desc`,
  name: `lower(name) asc`,
};

interface Row {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  banned: boolean;
  createdAt: string;
  providers: string | null;
  last_seen: string | null;
  views: number;
  likes: number;
  saves: number;
}

export default async function UsersPage({ searchParams }: PageProps<"/admin/users">) {
  await requireAdmin();
  const sp = await searchParams;
  const get = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const q = get("q").trim();
  const status = get("status");
  const provider = get("provider");
  const sort = SORTS[get("sort")] ? get("sort") : "newest";
  const page = Math.max(1, Number(get("page")) || 1);

  const where: string[] = [];
  const params: unknown[] = [];
  if (q) {
    params.push(`%${q.toLowerCase()}%`);
    where.push(`(lower(u.name) like $${params.length} or lower(u.email) like $${params.length})`);
  }
  if (status === "banned") where.push(`u.banned`);
  if (status === "admin") where.push(`u.role = 'admin'`);
  if (status === "active") where.push(`exists (select 1 from "session" s where s."userId" = u.id and s."updatedAt" > now() - interval '7 days')`);
  if (provider) {
    params.push(provider);
    where.push(`exists (select 1 from account a where a."userId" = u.id and a."providerId" = $${params.length})`);
  }
  const filter = where.length ? `where ${where.join(" and ")}` : "";

  const [{ total }, users, summary] = await Promise.all([
    one<{ total: number }>(`select count(*)::int as total from "user" u ${filter}`, params),
    rows<Row>(
      `select * from (select u.id, u.name, u.email, u.image, u.role, u.banned, u."createdAt",
         (select string_agg(distinct a."providerId", ',') from account a where a."userId" = u.id) as providers,
         greatest((select max(s."updatedAt") from "session" s where s."userId" = u.id), (select max(e.created_at) from item_event e where e.user_id = u.id)) as last_seen,
         (select count(*) from item_event e where e.user_id = u.id and e.type = 'view')::int as views,
         (select count(*) from item_like l where l.user_id = u.id)::int as likes,
         (select count(*) from saved_item s where s.user_id = u.id)::int as saves
       from "user" u ${filter}) t
       order by ${SORTS[sort]}
       limit ${PER_PAGE} offset ${(page - 1) * PER_PAGE}`,
      params,
    ),
    one<{ all: number; admins: number; banned: number; active: number }>(`
      select count(*)::int as "all",
        count(*) filter (where role = 'admin')::int as admins,
        count(*) filter (where banned)::int as banned,
        (select count(distinct "userId") from "session" where "updatedAt" > now() - interval '7 days')::int as active
      from "user"`),
  ]);
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const href = (p: number) => {
    const u = new URLSearchParams();
    for (const k of ["q", "status", "provider", "sort"]) if (get(k)) u.set(k, get(k));
    if (p > 1) u.set("page", String(p));
    return `/admin/users${u.size ? `?${u}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title="Users"
        description="Everyone who signed in, what they do on AiStack, and account controls."
        actions={
          <a href="/admin/export/users" download className="inline-flex h-9 items-center rounded-lg border border-line bg-surface px-3.5 text-sm font-semibold hover:border-brand hover:text-brand">
            Export CSV
          </a>
        }
      />
      <UserFilters counts={summary} />
      <Panel className="mt-4">
        {users.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-dim">
                  <th className="px-5 py-2.5 font-semibold">User</th>
                  <th className="px-2 py-2.5 font-semibold">Sign-in</th>
                  <th className="px-2 py-2.5 font-semibold">Status</th>
                  <th className="px-2 py-2.5 font-semibold">Joined</th>
                  <th className="px-2 py-2.5 font-semibold">Last seen</th>
                  <th className="px-2 py-2.5 text-right font-semibold">Views</th>
                  <th className="px-2 py-2.5 text-right font-semibold">Likes</th>
                  <th className="px-5 py-2.5 text-right font-semibold">Saves</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-surface-2/60">
                    <td className="px-5 py-2.5">
                      <Link href={`/admin/users/${u.id}`} className="flex items-center gap-3 hover:text-brand">
                        <Avatar name={u.name} image={u.image} />
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{u.name}</span>
                          <span className="block truncate text-xs text-dim">{u.email}</span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-2 py-2.5 capitalize text-dim">{u.providers?.replaceAll(",", ", ") ?? "—"}</td>
                    <td className="px-2 py-2.5">
                      <div className="flex gap-1">
                        {u.role === "admin" && <Badge tone="brand">Admin</Badge>}
                        {u.banned ? <Badge tone="red">Banned</Badge> : <Badge tone="green">Active</Badge>}
                      </div>
                    </td>
                    <td className="px-2 py-2.5 text-dim">{ago(u.createdAt)}</td>
                    <td className="px-2 py-2.5 text-dim">{ago(u.last_seen)}</td>
                    <td className="px-2 py-2.5 text-right tabular-nums">{u.views}</td>
                    <td className="px-2 py-2.5 text-right tabular-nums">{u.likes}</td>
                    <td className="px-5 py-2.5 text-right tabular-nums">{u.saves}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty>No users match these filters.</Empty>
        )}
        <Pager page={Math.min(page, pages)} pages={pages} href={href} />
      </Panel>
    </>
  );
}
