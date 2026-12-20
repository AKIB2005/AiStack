import { Download } from "lucide-react";
import { requireAdmin, rows, one } from "@/lib/admin";
import { PageHeader, Panel } from "../_components/ui";
import { Maintenance } from "./maintenance";

export const metadata = { title: "Data" };

const TABLES: [string, string][] = [
  ["user", "Users"],
  ["account", "Sign-in accounts"],
  ["session", "Sessions"],
  ["saved_item", "Saves"],
  ["item_like", "Likes"],
  ["item_event", "Activity events"],
  ["resource_override", "Catalog edits"],
  ["custom_resource", "Added resources"],
  ["admin_audit", "Audit log"],
  ["verification", "Verification tokens"],
];

const EXPORTS: [string, string, string][] = [
  ["users", "Users", "Every account with sign-in method, last seen and engagement"],
  ["resources", "Resources", "Every item with status, views, copies, likes and saves"],
  ["likes", "Likes", "Who liked what, and when"],
  ["saves", "Saves", "Who saved what, and when"],
  ["events", "Activity", "Every recorded view and copy"],
  ["custom", "Added resources", "Full content of items added in the admin panel"],
  ["overrides", "Catalog edits", "Hidden, featured and re-worded repo items"],
  ["audit", "Audit log", "Every change made in the admin panel"],
];

function size(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default async function DataPage() {
  await requireAdmin();
  const [tables, db] = await Promise.all([
    rows<{ name: string; n: number; bytes: number }>(
      `select t.name, (xpath('/row/c/text()', query_to_xml(format('select count(*) as c from %I', t.name), false, true, '')))[1]::text::int as n,
         pg_total_relation_size(quote_ident(t.name))::bigint as bytes
       from unnest($1::text[]) as t(name)`,
      [TABLES.map((t) => t[0])],
    ),
    one<{ bytes: number; version: string }>(`select pg_database_size(current_database())::bigint as bytes, split_part(version(), ' ', 2) as version`),
  ]);
  const byName = Object.fromEntries(tables.map((t) => [t.name, t]));

  return (
    <>
      <PageHeader title="Data" description="What's stored, downloads for your own records, and housekeeping." />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Database" description={`Postgres ${db.version} · ${size(Number(db.bytes))} in total`}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-dim">
                <th className="px-5 py-2.5 font-semibold">Table</th>
                <th className="px-2 py-2.5 text-right font-semibold">Rows</th>
                <th className="px-5 py-2.5 text-right font-semibold">Size</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {TABLES.map(([name, label]) => (
                <tr key={name}>
                  <td className="px-5 py-2.5">
                    {label} <span className="font-mono text-xs text-subtle">{name}</span>
                  </td>
                  <td className="px-2 py-2.5 text-right tabular-nums">{(byName[name]?.n ?? 0).toLocaleString("en-US")}</td>
                  <td className="px-5 py-2.5 text-right tabular-nums text-dim">{size(Number(byName[name]?.bytes ?? 0))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <Panel title="Exports" description="CSV files for spreadsheets. Each download is recorded in the audit log.">
          <ul className="divide-y divide-line">
            {EXPORTS.map(([name, label, desc]) => (
              <li key={name}>
                <a href={`/admin/export/${name}`} className="flex items-center gap-3 px-5 py-3 hover:bg-surface-2">
                  <Download className="size-4 text-dim" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{label}</span>
                    <span className="block text-xs text-dim">{desc}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <Panel title="Housekeeping" className="mt-6">
        <Maintenance />
      </Panel>
    </>
  );
}
