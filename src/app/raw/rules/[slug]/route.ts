import { buildSample, CDN_CACHE } from "@/lib/cdn";
import { RULES } from "@/content/rules";
import { getResource } from "@/content";

export function generateStaticParams() {
  return buildSample(
    RULES.map((r) => ({ slug: r.slug })),
  );
}

export async function GET(_req: Request, { params }: RouteContext<"/raw/rules/[slug]">) {
  const { slug } = await params;
  const found = await getResource("rules", slug);
  const rule = found?.kind === "rules" ? found : undefined;
  if (!rule) return new Response("Not found", { status: 404 });
  return new Response(rule.content, { headers: { "Content-Type": "text/plain; charset=utf-8", ...CDN_CACHE } });
}
