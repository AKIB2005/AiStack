import { buildSample, CDN_CACHE } from "@/lib/cdn";
import { COMPONENTS } from "@/content/components";
import { getResource } from "@/content";

/** A standalone page for one HTML/CSS element, loaded by card previews in an iframe. */
export function generateStaticParams() {
  return buildSample(
    COMPONENTS.filter((c) => c.html != null).flatMap((c) => [
    { slug: c.slug, theme: "light" },
    { slug: c.slug, theme: "dark" },
  ]),
  );
}

export async function GET(_req: Request, { params }: RouteContext<"/preview/elements/[slug]/[theme]">) {
  const { slug, theme } = await params;
  const found = await getResource("components", slug);
  const el = found?.kind === "components" && found.html != null ? found : undefined;
  if (!el) return new Response("Not found", { status: 404 });
  const dark = theme === "dark";
  const doc = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
html,body{height:100%;margin:0}
body{${el.category === "blocks" ? "display:block;" : "display:flex;align-items:center;justify-content:center;"}font-family:ui-sans-serif,system-ui,sans-serif;background:${dark ? "#151517" : "#ffffff"};color:${dark ? "#f4f4f5" : "#1c1917"};overflow:hidden}
${el.cssCode ?? ""}
</style></head><body>${el.html}</body></html>`;
  return new Response(doc, { headers: { "Content-Type": "text/html; charset=utf-8", ...CDN_CACHE } });
}
