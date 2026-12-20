import Link from "next/link";
import { getKind, type Kind } from "@/content";
import { requireAdmin, rows, one } from "@/lib/admin";
import { cn } from "@/lib/utils";
import { itemTitle } from "../_components/item-title";
import { ago, Avatar, Empty, PageHeader, Panel, Pager, StatCard } from "../_components/ui";

export const metadata = { title: "Activity" };

const RANGES = { "24h": "1 day", "7d": "7 days", "30d": "30 days", "90d": "90 days" } as const;
const TYPES = { all: "Everything", view: "Views", copy: "Copies", like: "Likes", save: "Saves", signup: "Sign-ups" } as const;
const VERB: Record<string, string> = { view: "viewed", copy: "copied", like: "liked", save: "saved", signup: "signed up" };
const PER_PAGE = 50;

export default async function ActivityPage({ searchParams }: PageProps<"/admin/activity">) {
  await requireAdmin();
  const sp = await searchParams;
  const range = (sp.range as keyof typeof RANGES) in RANGES ? (sp.range as keyof typeof RANGES) : "7d";
  const type = (sp.type as keyof typeof TYPES) in TYPES ? (sp.type as keyof typeof TYPES) : "all";
  const page = Math.max(1, Number(sp.page) || 1);
  const interval = RANGES[range];

  const feed = `
    select type, kind, slug, user_id, at from (
      select type, kind, slug, user_id, created_at as at from item_event
      union all select 'like', kind, slug, user_id, created_at from item_like
      union all select 'save', kind, slug, user_id, created_at from saved_item
      union all select 'signup', null, null, id, "createdAt" from "user"
    ) f where at > now() - $1::interval ${type === "all" ? "" : "and type = $2"}`;
  const params = type === "all" ? [interval] : [interval, type];

  const [totals, { total }, events, top] = await Promise.all([
    rows<{ type: string; n: number; people: number }>(`select type, count(*)::int as n, count(distinct user_id)::int as people from (${feed}) x group by type`, params),
    one<{ total: number }>(`select count(*)::int as total from (${feed}) x`, params),
    rows<{ type: string; kind: Kind | null; slug: string | null; at: string; id: string; name: string; email: string; image: string | null }>(
      `select x.type, x.kind, x.slug, x.at, u.id, u.name, u.email, u.image from (${feed}) x join "user" u on u.id = x.user_id
       order by x.at desc limit ${PER_PAGE} offset ${(page - 1) * PER_PAGE}`,
      params,
    ),
    rows<{ kind: Kind; slug: string; n: number }>(
      `select kind, slug, count(*)::int as n from (${feed}) x where kind is not null group by kind, slug order by n desc limit 10`,
      params,
    ),
  ]);
  const by = Object.fromEntries(totals.map((t) => [t.type, t]));
  const [eventTitles, topTitles] = await Promise.all([
    Promise.all(events.map((e) => (e.kind && e.slug ? itemTitle(e.kind, e.slug) : Promise.resolve("")))),
    Promise.all(top.map((t) => itemTitle(t.kind, t.slug))),
  ]);
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const link = (patch: Record<string, string | number>) => {
    const u = new URLSearchParams();
    const next = { range, type, ...patch } as Record<string, string | number>;
    if (next.range !== "7d") u.set("range", String(next.range));
    if (next.type !== "all") u.set("type", String(next.type));
    if (next.page && Number(next.page) > 1) u.set("page", String(next.page));
    return `/admin/activity${u.size ? `?${u}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title="Activity"
        description="What signed-in people do: item views and copies, likes, saves and sign-ups."
        actions={
          <div className="flex rounded-lg border border-line bg-surface p-0.5">
            {Object.keys(RANGES).map((r) => (
              <Link key={r} href={link({ range: r, page: 1 })} className={cn("rounded-md px-3 py-1.5 text-sm font-medium", r === range ? "bg-fg text-bg" : "text-dim hover:text-fg")}>
                {r}
              </Link>
            ))}
          </div>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {(["view", "copy", "like", "save", "signup"] as const).map((t) => (
          <StatCard key={t} label={TYPES[t]} value={by[t]?.n ?? 0} hint={t === "signup" ? undefined : `${by[t]?.people ?? 0} people`} href={link({ type: t, page: 1 })} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Panel
          title="Feed"
          action={
            <div className="flex flex-wrap gap-1">
              {(Object.keys(TYPES) as (keyof typeof TYPES)[]).map((t) => (
                <Link key={t} href={link({ type: t, page: 1 })} className={cn("rounded-md px-2 py-1 text-xs font-medium", t === type ? "bg-brand-soft text-brand" : "text-dim hover:text-fg")}>
                  {TYPES[t]}
                </Link>
              ))}
            </div>
          }
        >
          {events.length ? (
            <ul className="divide-y divide-line">
              {events.map((e, i) => (
                <li key={i} className="flex items-center gap-3 px-5 py-2.5 text-sm">
                  <Link href={`/admin/users/${e.id}`} className="shrink-0">
                    <Avatar name={e.name} image={e.image} />
                  </Link>
                  <p className="min-w-0 flex-1 truncate">
                    <Link href={`/admin/users/${e.id}`} className="font-medium hover:text-brand">
                      {e.name}
                    </Link>{" "}
                    <span className="text-dim">{VERB[e.type] ?? e.type}</span>{" "}
                    {e.kind && e.slug && (
                      <Link href={`/admin/resources/${e.kind}/${e.slug}`} className="font-medium hover:text-brand">
                        {eventTitles[i]}
                      </Link>
                    )}
                  </p>
                  <span className="shrink-0 text-xs text-subtle">{ago(e.at)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>Nothing in this period.</Empty>
          )}
          <Pager page={Math.min(page, pages)} pages={pages} href={(p) => link({ page: p })} />
        </Panel>
        <Panel title={`Top items, ${range}`} description={type === "all" ? "Across views, copies, likes and saves." : TYPES[type]}>
          {top.length ? (
            <ol className="divide-y divide-line">
              {top.map((t, i) => (
                <li key={`${t.kind}/${t.slug}`} className="flex items-center gap-3 px-5 py-2.5">
                  <span className="w-5 text-right text-xs tabular-nums text-subtle">{i + 1}</span>
                  <Link href={`/admin/resources/${t.kind}/${t.slug}`} className="min-w-0 flex-1 hover:text-brand">
                    <span className="block truncate text-sm font-medium">{topTitles[i]}</span>
                    <span className="block text-xs text-dim">{getKind(t.kind)?.singular}</span>
                  </Link>
                  <span className="text-xs tabular-nums text-dim">{t.n}</span>
                </li>
              ))}
            </ol>
          ) : (
            <Empty>No item activity in this period.</Empty>
          )}
        </Panel>
      </div>
    </>
  );
}
