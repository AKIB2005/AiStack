import Link from "next/link";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/back-button";
import { CardPreview } from "@/components/card-preview";
import { getKind, KIND_IDS, type Kind } from "@/content";
import { STATIC_BY_KIND } from "@/content/catalog";
import { requireAdmin, rows } from "@/lib/admin";
import { Badge } from "../../../_components/fields";
import { ago, Avatar, Empty, PageHeader, Panel, StatCard } from "../../../_components/ui";
import { adminCatalog, customRow } from "../../data";
import { DetailsForm } from "../../edit-details";
import { ResourceForm } from "../../resource-form";
import { ItemActions } from "./item-actions";

export const metadata = { title: "Resource" };

const LABEL: Record<string, string> = { view: "viewed", copy: "copied", like: "liked", save: "saved" };

export default async function ResourceDetail({ params }: PageProps<"/admin/resources/[kind]/[slug]">) {
  await requireAdmin();
  const { kind: k, slug } = await params;
  if (!(KIND_IDS as string[]).includes(k)) notFound();
  const kind = k as Kind;
  const item = (await adminCatalog()).find((i) => i.kind === kind && i.slug === slug);
  if (!item) notFound();
  const [custom, people] = await Promise.all([
    item.custom ? customRow(kind, slug) : undefined,
    rows<{ type: string; at: string; id: string; name: string; email: string; image: string | null }>(
      `select t.type, t.at, u.id, u.name, u.email, u.image from (
         select user_id, type, created_at as at from item_event where kind = $1 and slug = $2
         union all select user_id, 'like', created_at from item_like where kind = $1 and slug = $2
         union all select user_id, 'save', created_at from saved_item where kind = $1 and slug = $2
       ) t join "user" u on u.id = t.user_id order by t.at desc limit 30`,
      [kind, slug],
    ),
  ]);
  const repo = STATIC_BY_KIND[kind].find((r) => r.slug === slug);
  const off = item.hidden || item.draft || Boolean(item.deletedAt);

  return (
    <>
      <BackButton fallbackHref="/admin/resources" label="Resources" />
      <PageHeader
        title={item.title}
        description={`${getKind(kind)?.singular} · ${item.categoryName} · /${kind}/${slug}`}
        actions={<ItemActions kind={kind} slug={slug} title={item.title} off={off} deleted={Boolean(item.deletedAt)} />}
      />
      <div className="-mt-3 mb-6 flex flex-wrap gap-1.5">
        {item.deletedAt ? <Badge tone="red">In the recycle bin</Badge> : item.draft ? <Badge tone="amber">Draft</Badge> : item.hidden ? <Badge tone="red">Hidden from the site</Badge> : <Badge tone="green">Live</Badge>}
        {item.custom ? <Badge tone="brand">Added in admin</Badge> : <Badge>From the repo</Badge>}
        {item.edited && <Badge>Edited</Badge>}
        {item.featured && <Badge tone="amber">Featured</Badge>}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,400px)_1fr]">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-dim">How it looks on the site</p>
          <article className="overflow-hidden rounded-xl border border-line bg-surface">
            <CardPreview slug={item.slug} preview={item.card.preview} htmlBase={off ? "/admin/preview" : undefined} />
            <div className="p-4">
              <h3 className="text-base font-bold leading-snug tracking-tight sm:text-lg">{item.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-dim">{item.summary}</p>
            </div>
          </article>
        </div>
        <div className="grid content-start gap-4 sm:grid-cols-2 lg:mt-6">
          <StatCard label="Views" value={item.views} hint="signed-in people, all time" />
          <StatCard label="Copies" value={item.copies} />
          <StatCard label="Likes" value={item.likes} />
          <StatCard label="Saves" value={item.saves} />
        </div>
      </div>

      <div className="mt-6">
        {custom ? (
          <ResourceForm
            mode="update"
            initial={{
              kind,
              slug,
              title: custom.title,
              summary: custom.summary,
              category: custom.category,
              tags: custom.tags ?? [],
              featured: custom.featured,
              published: custom.published,
              data: custom.data ?? {},
            }}
          />
        ) : (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
            <Panel title="Details" description="The code and content ship with the repo; you can change how the item is listed.">
              <div className="p-5">
                <DetailsForm item={item} />
              </div>
            </Panel>
            <Panel title="Source" description="Where this item was imported from. Only admins see this.">
              <dl className="space-y-3 p-5 text-sm">
                {repo?.origin ? (
                  <>
                    <Row label="Repository">
                      <a href={repo.origin.repo} target="_blank" rel="noreferrer" className="break-all text-brand hover:underline">
                        {repo.origin.repo.replace(/^https:\/\/github\.com\//, "")}
                      </a>
                    </Row>
                    {repo.origin.path && <Row label="Path"><span className="break-all font-mono text-xs">{repo.origin.path}</span></Row>}
                    {repo.origin.name && <Row label="Upstream name">{repo.origin.name}</Row>}
                    <Row label="License">{repo.origin.license}</Row>
                    {repo.origin.commit && <Row label="Commit"><span className="font-mono text-xs">{repo.origin.commit.slice(0, 12)}</span></Row>}
                  </>
                ) : (
                  <p className="text-dim">AiStack original.</p>
                )}
                <Row label="Added">{item.added}</Row>
              </dl>
            </Panel>
          </div>
        )}
      </div>

      <Panel title="Who used it" description="Latest views, copies, likes and saves." className="mt-6">
        {people.length ? (
          <ul className="divide-y divide-line">
            {people.map((p, i) => (
              <li key={i}>
                <Link href={`/admin/users/${p.id}`} className="flex items-center gap-3 px-5 py-2.5 hover:bg-surface-2">
                  <Avatar name={p.name} image={p.image} />
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="font-medium">{p.name}</span> <span className="text-dim">{LABEL[p.type] ?? p.type} it</span>
                    <span className="block truncate text-xs text-subtle">{p.email}</span>
                  </span>
                  <span className="text-xs text-subtle">{ago(p.at)}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>Nobody has opened this item since tracking started.</Empty>
        )}
      </Panel>
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-dim">{label}</dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}
