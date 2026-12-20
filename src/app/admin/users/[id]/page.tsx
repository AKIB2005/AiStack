import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getKind, type Kind } from "@/content";
import { requireAdmin, rows } from "@/lib/admin";
import { Badge } from "../../_components/fields";
import { itemTitle } from "../../_components/item-title";
import { ago, Avatar, Empty, Panel, StatCard, withinDays } from "../../_components/ui";
import { EndSessionButton, UserActions } from "./user-actions";

export const metadata = { title: "User" };

interface User {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  banned: boolean;
  banReason: string | null;
  banExpires: string | null;
  emailVerified: boolean;
  createdAt: string;
}

const VERB: Record<string, string> = { view: "Viewed", copy: "Copied", like: "Liked", save: "Saved" };

/** Short, readable device label from a user agent string. */
function device(ua: string | null) {
  if (!ua) return "Unknown device";
  const browser = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Browser";
  const os = /iPhone|iPad/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Mac OS X/.test(ua) ? "macOS" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "";
  return os ? `${browser} on ${os}` : browser;
}

export default async function UserDetail({ params }: PageProps<"/admin/users/[id]">) {
  const admin = await requireAdmin();
  const { id } = await params;
  const [user] = await rows<User>(
    `select id, name, email, image, role, banned, "banReason", "banExpires", "emailVerified", "createdAt" from "user" where id = $1`,
    [id],
  );
  if (!user) notFound();

  const [accounts, sessions, activity, counts] = await Promise.all([
    rows<{ providerId: string; createdAt: string }>(`select "providerId", "createdAt" from account where "userId" = $1`, [id]),
    rows<{ id: string; createdAt: string; updatedAt: string; expiresAt: string; ipAddress: string | null; userAgent: string | null; impersonatedBy: string | null }>(
      `select id, "createdAt", "updatedAt", "expiresAt", "ipAddress", "userAgent", "impersonatedBy" from "session" where "userId" = $1 and "expiresAt" > now() order by "updatedAt" desc`,
      [id],
    ),
    rows<{ type: string; kind: Kind; slug: string; at: string }>(
      `select type, kind, slug, at from (
         select type, kind, slug, created_at as at from item_event where user_id = $1
         union all select 'like', kind, slug, created_at from item_like where user_id = $1
         union all select 'save', kind, slug, created_at from saved_item where user_id = $1
       ) t order by at desc limit 60`,
      [id],
    ),
    rows<{ views: number; copies: number; likes: number; saves: number }>(
      `select (select count(*) from item_event where user_id = $1 and type = 'view')::int as views,
              (select count(*) from item_event where user_id = $1 and type = 'copy')::int as copies,
              (select count(*) from item_like where user_id = $1)::int as likes,
              (select count(*) from saved_item where user_id = $1)::int as saves`,
      [id],
    ),
  ]);
  const c = counts[0];
  const titles = await Promise.all(activity.map((a) => itemTitle(a.kind, a.slug)));
  const lastSeen = [sessions[0]?.updatedAt, activity[0]?.at].filter(Boolean).sort().pop();

  return (
    <>
      <Link href="/admin/users" className="mb-3 inline-flex items-center gap-1.5 text-sm text-dim hover:text-fg">
        <ArrowLeft className="size-4" /> Users
      </Link>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={user.name} image={user.image} className="size-14 text-base" />
          <div>
            <h1 className="text-2xl font-black tracking-tight">{user.name}</h1>
            <p className="text-sm text-dim">{user.email}</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {user.role === "admin" && <Badge tone="brand">Admin</Badge>}
              {user.banned ? <Badge tone="red">Banned</Badge> : <Badge tone="green">Active</Badge>}
              {accounts.map((a) => (
                <Badge key={a.providerId}>{a.providerId === "github" ? "GitHub" : a.providerId === "google" ? "Google" : a.providerId}</Badge>
              ))}
              {id === admin.id && <Badge>You</Badge>}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <UserActions id={user.id} email={user.email} role={user.role} banned={user.banned} self={id === admin.id} />
        </div>
      </div>

      {user.banned && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/5 px-5 py-3 text-sm">
          <span className="font-semibold text-red-600 dark:text-red-400">Banned</span>
          {user.banReason && <> · {user.banReason}</>}
          {user.banExpires ? <> · until {new Date(user.banExpires).toLocaleDateString("en-US", { dateStyle: "medium" })}</> : <> · no end date</>}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Joined" value={new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} hint={withinDays(user.createdAt, 30) ? ago(user.createdAt) : undefined} />
        <StatCard label="Last seen" value={lastSeen ? ago(lastSeen) : "never"} hint={`${sessions.length} active session${sessions.length === 1 ? "" : "s"}`} />
        <StatCard label="Items viewed" value={c.views} hint={`${c.copies} copies`} />
        <StatCard label="Likes · saves" value={`${c.likes} · ${c.saves}`} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Panel title="Activity" description="Latest views, copies, likes and saves.">
          {activity.length ? (
            <ul className="divide-y divide-line">
              {activity.map((a, i) => (
                <li key={i} className="flex items-center gap-3 px-5 py-2.5 text-sm">
                  <span className="w-16 shrink-0 text-xs font-semibold text-dim">{VERB[a.type] ?? a.type}</span>
                  <Link href={`/admin/resources/${a.kind}/${a.slug}`} className="min-w-0 flex-1 truncate font-medium hover:text-brand">
                    {titles[i]}
                  </Link>
                  <span className="hidden shrink-0 text-xs text-subtle sm:inline">{getKind(a.kind)?.singular}</span>
                  <span className="w-20 shrink-0 text-right text-xs text-subtle">{ago(a.at)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>No activity yet.</Empty>
          )}
        </Panel>
        <Panel title="Sessions" description="Devices signed in right now.">
          {sessions.length ? (
            <ul className="divide-y divide-line">
              {sessions.map((s) => (
                <li key={s.id} className="flex items-start justify-between gap-3 px-5 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium">
                      {device(s.userAgent)}
                      {s.impersonatedBy && <span className="ml-1.5 text-xs text-amber-600">(impersonation)</span>}
                    </p>
                    <p className="text-xs text-dim">
                      {s.ipAddress ?? "IP unknown"} · active {ago(s.updatedAt)}
                    </p>
                    <p className="text-xs text-subtle">Signed in {ago(s.createdAt)}</p>
                  </div>
                  {id !== admin.id && <EndSessionButton userId={id} sessionId={s.id} />}
                </li>
              ))}
            </ul>
          ) : (
            <Empty>Not signed in anywhere.</Empty>
          )}
        </Panel>
      </div>
    </>
  );
}
