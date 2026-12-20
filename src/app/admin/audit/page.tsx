import Link from "next/link";
import { requireAdmin, rows, one } from "@/lib/admin";
import { ago, Avatar, Empty, PageHeader, Panel, Pager } from "../_components/ui";

export const metadata = { title: "Audit log" };

const PER_PAGE = 50;

const LABEL: Record<string, string> = {
  "resource.hide": "hid",
  "resource.show": "made live",
  "resource.edit": "edited",
  "resource.reset": "restored",
  "resource.create": "added",
  "resource.update": "updated",
  "resource.delete": "deleted",
  "user.make-admin": "made an admin:",
  "user.remove-admin": "removed admin rights from",
  "user.ban": "banned",
  "user.unban": "lifted the ban on",
  "user.signout-all": "signed out every session of",
  "user.signout-session": "ended a session of",
  "user.delete": "deleted the account",
  "data.export": "exported",
  "data.purge-events": "deleted old activity",
  "data.purge-sessions": "cleaned up expired sessions",
  "data.refresh-catalog": "refreshed the catalog",
  "admin.pin-ok": "unlocked the admin panel",
  "admin.pin-failed": "entered a wrong admin PIN",
};

export default async function AuditPage({ searchParams }: PageProps<"/admin/audit">) {
  await requireAdmin();
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const [{ total }, entries] = await Promise.all([
    one<{ total: number }>(`select count(*)::int as total from admin_audit`),
    rows<{ id: string; action: string; target: string | null; meta: Record<string, unknown>; created_at: string; actor_id: string | null; name: string | null; image: string | null }>(
      `select a.id, a.action, a.target, a.meta, a.created_at, a.actor_id, u.name, u.image
       from admin_audit a left join "user" u on u.id = a.actor_id
       order by a.created_at desc limit ${PER_PAGE} offset ${(page - 1) * PER_PAGE}`,
    ),
  ]);
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));

  return (
    <>
      <PageHeader
        title="Audit log"
        description="Every change made in the admin panel, newest first."
        actions={
          <a href="/admin/export/audit" download className="inline-flex h-9 items-center rounded-lg border border-line bg-surface px-3.5 text-sm font-semibold hover:border-brand hover:text-brand">
            Export CSV
          </a>
        }
      />
      <Panel>
        {entries.length ? (
          <ul className="divide-y divide-line">
            {entries.map((e) => {
              const isItem = e.action.startsWith("resource.") && e.target?.includes("/") && e.action !== "resource.delete";
              return (
                <li key={e.id} className="flex items-start gap-3 px-5 py-3 text-sm">
                  <Avatar name={e.name ?? "?"} image={e.image} />
                  <div className="min-w-0 flex-1">
                    <p>
                      <span className="font-medium">{e.name ?? "Deleted admin"}</span> <span className="text-dim">{LABEL[e.action] ?? e.action}</span>{" "}
                      {e.target &&
                        (isItem ? (
                          <Link href={`/admin/resources/${e.target}`} className="font-mono text-xs text-brand hover:underline">
                            {e.target}
                          </Link>
                        ) : (
                          <span className="font-mono text-xs">{e.target}</span>
                        ))}
                    </p>
                    {Object.keys(e.meta ?? {}).length > 0 && (
                      <p className="mt-0.5 truncate font-mono text-xs text-subtle">
                        {Object.entries(e.meta)
                          .map(([k, v]) => `${k}: ${Array.isArray(v) ? `${v.length} items` : String(v)}`)
                          .join(" · ")}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 text-xs text-subtle" title={new Date(e.created_at).toISOString()}>
                    {ago(e.created_at)}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <Empty>No admin changes yet.</Empty>
        )}
        <Pager page={Math.min(page, pages)} pages={pages} href={(p) => `/admin/audit${p > 1 ? `?page=${p}` : ""}`} />
      </Panel>
    </>
  );
}
