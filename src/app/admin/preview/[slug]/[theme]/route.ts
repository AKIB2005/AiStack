import { connection } from "next/server";
import { COMPONENTS } from "@/content/components";
import { customToResource, type CustomRow } from "@/content/catalog";
import { assertAdmin, rows } from "@/lib/admin";

/**
 * Admin-only preview of an HTML/CSS element, including hidden items and drafts
 * (the public /preview/elements route serves only live items). Never cached.
 */
export async function GET(_req: Request, { params }: RouteContext<"/admin/preview/[slug]/[theme]">) {
  await connection();
  if (!(await assertAdmin().catch(() => null))) return new Response("Not found", { status: 404 });
  const { slug, theme } = await params;
  let el: { html?: string; cssCode?: string; category: string } | undefined = COMPONENTS.find((c) => c.slug === slug && c.html != null);
  if (!el) {
    const [row] = await rows<CustomRow>(
      `select kind, slug, title, summary, category, tags, data, published, featured, created_at::text from custom_resource where kind = 'components' and slug = $1`,
      [slug],
    );
    const r = row && customToResource(row);
    if (r?.kind === "components") el = r;
  }
  if (!el?.html) return new Response("Not found", { status: 404 });
  const dark = theme === "dark";
  const doc = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
html,body{height:100%;margin:0}
body{${el.category === "blocks" ? "display:block;" : "display:flex;align-items:center;justify-content:center;"}font-family:ui-sans-serif,system-ui,sans-serif;background:${dark ? "#151517" : "#ffffff"};color:${dark ? "#f4f4f5" : "#1c1917"};overflow:hidden}
${el.cssCode ?? ""}
</style></head><body>${el.html}</body></html>`;
  return new Response(doc, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store" } });
}
