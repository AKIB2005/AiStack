import Link from "next/link";
import { getKind, kindCounts, type Kind } from "@/content";
import { STATIC_BY_KIND } from "@/content/catalog";
import { requireAdmin, rows, one } from "@/lib/admin";
import { ago, Avatar, Empty, PageHeader, Panel, StatCard } from "./_components/ui";
import { TrendChart, type TrendPoint } from "./_components/trend-chart";
import { itemTitle } from "./_components/item-title";

export const metadata = { title: "Overview" };

interface Totals {
  users: number;
  new7: number;
  newPrev7: number;
  active7: number;
  activePrev7: number;
  banned: number;
  likes: number;
  saves: number;
  views7: number;
  viewsPrev7: number;
  copies7: number;
  hidden: number;
  custom: number;
}

const pct = (now: number, before: number) => (before ? ((now - before) / before) * 100 : null);

export default async function AdminOverview() {
  await requireAdmin();
  const [t, trend, topViewed, topLiked, recentUsers, recentAudit, catalog] = await Promise.all([
    one<Totals>(`
      select
        (select count(*) from "user")::int as users,
        (select count(*) from "user" where "createdAt" > now() - interval '7 days')::int as "new7",
        (select count(*) from "user" where "createdAt" between now() - interval '14 days' and now() - interval '7 days')::int as "newPrev7",
        (select count(distinct "userId") from "session" where "updatedAt" > now() - interval '7 days')::int as "active7",
        (select count(distinct "userId") from "session" where "updatedAt" between now() - interval '14 days' and now() - interval '7 days')::int as "activePrev7",
        (select count(*) from "user" where banned)::int as banned,
        (select count(*) from item_like)::int as likes,
        (select count(*) from saved_item)::int as saves,
        (select count(*) from item_event where type = 'view' and created_at > now() - interval '7 days')::int as "views7",
        (select count(*) from item_event where type = 'view' and created_at between now() - interval '14 days' and now() - interval '7 days')::int as "viewsPrev7",
        (select count(*) from item_event where type = 'copy' and created_at > now() - interval '7 days')::int as "copies7",
        (select count(*) from resource_override where hidden)::int as hidden,
        (select count(*) from custom_resource)::int as custom`),
    rows<TrendPoint>(`
      with days as (select generate_series(current_date - 29, current_date, interval '1 day')::date as day)
      select to_char(d.day, 'YYYY-MM-DD') as day,
        (select count(*) from "user" u where u."createdAt"::date = d.day)::int as signups,
        (select count(distinct user_id) from (
           select e.user_id from item_event e where e.created_at::date = d.day
           union select s."userId" from "session" s where s."createdAt"::date = d.day or s."updatedAt"::date = d.day
         ) a)::int as active,
        (select count(*) from item_event e where e.type = 'view' and e.created_at::date = d.day)::int as views
      from days d order by d.day`),
    rows<{ kind: Kind; slug: string; n: number }>(
      `select kind, slug, count(*)::int as n from item_event where type = 'view' and created_at > now() - interval '30 days' group by kind, slug order by n desc limit 8`,
    ),
    rows<{ kind: Kind; slug: string; likes: number; saves: number }>(`
      select kind, slug, sum(likes)::int as likes, sum(saves)::int as saves from (
        select kind, slug, 1 as likes, 0 as saves from item_like
        union all select kind, slug, 0, 1 from saved_item
      ) t group by kind, slug order by sum(likes) + sum(saves) desc limit 8`),
    rows<{ id: string; name: string; email: string; image: string | null; createdAt: string }>(
      `select id, name, email, image, "createdAt" from "user" order by "createdAt" desc limit 6`,
    ),
    rows<{ action: string; target: string | null; created_at: string; actor: string | null }>(
      `select a.action, a.target, a.created_at, u.name as actor from admin_audit a left join "user" u on u.id = a.actor_id order by a.created_at desc limit 6`,
    ),
    kindCounts(),
  ]);
  const totalItems = Object.values(catalog).reduce((a, b) => a + b, 0);
  const repoTotal = Object.values(STATIC_BY_KIND).reduce((a, b) => a + b.length, 0);

  return (
    <>
      <PageHeader title="Overview" description="How AiStack is doing: people, engagement and the catalog." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Users" value={t.users} delta={pct(t.new7, t.newPrev7)} hint={`${t.new7} new this week`} href="/admin/users" />
        <StatCard label="Active this week" value={t.active7} delta={pct(t.active7, t.activePrev7)} hint="signed in or browsing" href="/admin/users?sort=active" />
        <StatCard label="Item views, 7 days" value={t.views7} delta={pct(t.views7, t.viewsPrev7)} hint={`${t.copies7.toLocaleString("en-US")} copies`} href="/admin/activity" />
        <StatCard label="Live items" value={totalItems} hint={`${t.custom} added here · ${t.hidden} hidden`} href="/admin/resources" />
      </div>

      <Panel title="Last 30 days" description="Sign-ups, active users and item views per day." className="mt-6">
        <div className="p-4">
          <TrendChart data={trend} />
        </div>
      </Panel>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel title="Most viewed, 30 days" action={<Link href="/admin/activity" className="text-xs font-medium text-brand hover:underline">All activity</Link>}>
          {topViewed.length ? (
            <ol className="divide-y divide-line">
              {topViewed.map((r, i) => (
                <ItemRow key={`${r.kind}/${r.slug}`} rank={i + 1} kind={r.kind} slug={r.slug} value={`${r.n} views`} />
              ))}
            </ol>
          ) : (
            <Empty>No views recorded yet. Views are counted when signed-in people open an item.</Empty>
          )}
        </Panel>
        <Panel title="Most liked and saved">
          {topLiked.length ? (
            <ol className="divide-y divide-line">
              {topLiked.map((r, i) => (
                <ItemRow key={`${r.kind}/${r.slug}`} rank={i + 1} kind={r.kind} slug={r.slug} value={`${r.likes} ♥ · ${r.saves} saved`} />
              ))}
            </ol>
          ) : (
            <Empty>No likes or saves yet.</Empty>
          )}
          <p className="border-t border-line px-5 py-2.5 text-xs text-dim">
            {t.likes.toLocaleString("en-US")} likes and {t.saves.toLocaleString("en-US")} saves in total
          </p>
        </Panel>
        <div className="space-y-6">
          <Panel title="Newest users" action={<Link href="/admin/users" className="text-xs font-medium text-brand hover:underline">All users</Link>}>
            <ul className="divide-y divide-line">
              {recentUsers.map((u) => (
                <li key={u.id}>
                  <Link href={`/admin/users/${u.id}`} className="flex items-center gap-3 px-5 py-2.5 hover:bg-surface-2">
                    <Avatar name={u.name} image={u.image} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{u.name}</span>
                      <span className="block truncate text-xs text-dim">{u.email}</span>
                    </span>
                    <span className="text-xs text-subtle">{ago(u.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Recent admin changes" action={<Link href="/admin/audit" className="text-xs font-medium text-brand hover:underline">Audit log</Link>}>
            {recentAudit.length ? (
              <ul className="divide-y divide-line">
                {recentAudit.map((a, i) => (
                  <li key={i} className="px-5 py-2.5 text-sm">
                    <span className="font-medium">{a.actor ?? "Someone"}</span> <span className="text-dim">{a.action.replace(".", " · ")}</span>
                    {a.target && <span className="block truncate font-mono text-xs text-subtle">{a.target}</span>}
                    <span className="block text-xs text-subtle">{ago(a.created_at)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <Empty>No admin changes yet.</Empty>
            )}
          </Panel>
        </div>
      </div>

      <Panel title="Catalog" description={`${totalItems.toLocaleString("en-US")} live items (${repoTotal.toLocaleString("en-US")} ship with the repo).`} className="mt-6">
        <div className="grid divide-y divide-line sm:grid-cols-5 sm:divide-x sm:divide-y-0">
          {(Object.keys(catalog) as Kind[]).map((k) => (
            <Link key={k} href={`/admin/resources?kind=${k}`} className="px-5 py-4 hover:bg-surface-2">
              <p className="text-xs text-dim">{getKind(k)?.name}</p>
              <p className="mt-1 text-xl font-bold tabular-nums">{catalog[k].toLocaleString("en-US")}</p>
            </Link>
          ))}
        </div>
      </Panel>
      {t.banned > 0 && (
        <p className="mt-4 text-xs text-dim">
          {t.banned} banned {t.banned === 1 ? "account" : "accounts"} ·{" "}
          <Link href="/admin/users?status=banned" className="text-brand hover:underline">review</Link>
        </p>
      )}
    </>
  );
}

async function ItemRow({ rank, kind, slug, value }: { rank: number; kind: Kind; slug: string; value: string }) {
  return (
    <li className="flex items-center gap-3 px-5 py-2.5">
      <span className="w-5 text-right text-xs tabular-nums text-subtle">{rank}</span>
      <Link href={`/admin/resources/${kind}/${slug}`} className="min-w-0 flex-1 hover:text-brand">
        <span className="block truncate text-sm font-medium">{await itemTitle(kind, slug)}</span>
        <span className="block text-xs text-dim">{getKind(kind)?.singular}</span>
      </Link>
      <span className="shrink-0 text-xs tabular-nums text-dim">{value}</span>
    </li>
  );
}
