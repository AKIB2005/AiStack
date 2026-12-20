import { buildSample, CDN_CACHE } from "@/lib/cdn";
import { COMPONENTS } from "@/content/components";
import { getResource } from "@/content";

/** HTML/CSS elements as one copy-ready snippet. */
export function generateStaticParams() {
  return buildSample(
    COMPONENTS.filter((c) => c.html != null).map((c) => ({ slug: c.slug })),
  );
}

export async function GET(_req: Request, { params }: RouteContext<"/raw/elements/[slug]">) {
  const { slug } = await params;
  const found = await getResource("components", slug);
  const el = found?.kind === "components" && found.html != null ? found : undefined;
  if (!el) return new Response("Not found", { status: 404 });
  return new Response(`${el.html}\n\n<style>\n${el.cssCode ?? ""}\n</style>\n`, { headers: { "Content-Type": "text/plain; charset=utf-8", ...CDN_CACHE } });
}
