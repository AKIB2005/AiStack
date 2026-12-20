import { allResources, getKind, getResource, type Kind } from "@/content";
import { buildSample } from "@/lib/cdn";
import { ogImage } from "@/lib/og";

/** Link preview image for one item, rendered on first request and cached. */
export async function generateStaticParams() {
  return buildSample((await allResources()).map((r) => ({ kind: r.kind, slug: r.slug })));
}

export async function GET(_req: Request, { params }: RouteContext<"/og/[kind]/[slug]">) {
  const { kind, slug } = await params;
  const k = getKind(kind);
  const r = k && (await getResource(kind as Kind, slug));
  if (!k || !r) return new Response("Not found", { status: 404 });
  const category = k.categories.find((c) => c.id === r.category)?.name;
  return ogImage({ eyebrow: `${k.singular}${category ? ` · ${category}` : ""}`, title: r.title, subtitle: r.summary });
}
