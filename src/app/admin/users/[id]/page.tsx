import { notFound } from "next/navigation";
import { BackButton } from "@/components/back-button";
import { requireAdmin, rows } from "@/lib/admin";
import { Badge } from "../../_components/fields";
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

  const [accounts, sessions, lastEvent, counts] = await Promise.all([
    rows<{ providerId: string; createdAt: string }>(`select "providerId", "createdAt" from account where "userId" = $1`, [id]),
    rows<{ id: string; createdAt: string; updatedAt: string; expiresAt: string; ipAddress: string | null; userAgent: string | null; impersonatedBy: string | null }>(
      `select id, "createdAt", "updatedAt", "expiresAt", "ipAddress", "userAgent", "impersonatedBy" from "session" where "userId" = $1 and "expiresAt" > now() order by "updatedAt" desc`,
      [id],
    ),
    rows<{ at: string }>(`select max(created_at) as at from item_event where user_id = $1`, [id]),
    rows<{ views: number; copies: number; likes: number; saves: number }>(
      `select (select count(*) from item_event where user_id = $1 and type = 'view')::int as views,
              (select count(*) from item_event where user_id = $1 and type = 'copy')::int as copies,
              (select count(*) from item_like where user_id = $1)::int as likes,
              (select count(*) from saved_item where user_id = $1)::int as saves`,
      [id],
    ),
  ]);
  const c = counts[0];
  const blockedIps = user.banned ? await rows<{ ip: string }>(`select ip from banned_ip where user_id = $1 order by created_at`, [id]) : [];
  const lastSeen = [sessions[0]?.updatedAt, lastEvent[0]?.at].filter(Boolean).map((d) => new Date(d as string).toISOString()).sort().pop();

  return (
    <>
      <BackButton fallbackHref="/admin/users" label="Users" />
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
          <UserActions id={user.id} email={user.email} banned={user.banned} self={id === admin.id || user.role === "admin"} />
        </div>
      </div>

      {user.banned && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/5 px-5 py-3 text-sm">
          <span className="font-semibold text-red-600 dark:text-red-400">Banned</span>
          {user.banReason && <> · {user.banReason}</>}
          {user.banExpires ? <> · until {new Date(user.banExpires).toLocaleDateString("en-US", { dateStyle: "medium" })}</> : <> · no end date</>}
          {blockedIps.length > 0 && (
            <span className="mt-1 block text-xs text-dim">
              Blocked IP addresses: <span className="font-mono">{blockedIps.map((r) => r.ip).join(", ")}</span>
            </span>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Joined" value={new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} hint={withinDays(user.createdAt, 30) ? ago(user.createdAt) : undefined} />
        <StatCard label="Last seen" value={lastSeen ? ago(lastSeen) : "never"} hint={`${sessions.length} active session${sessions.length === 1 ? "" : "s"}`} />
        <StatCard label="Items viewed" value={c.views} hint={`${c.copies} copies`} />
        <StatCard label="Likes · saves" value={`${c.likes} · ${c.saves}`} />
      </div>

      <div className="mt-6">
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
