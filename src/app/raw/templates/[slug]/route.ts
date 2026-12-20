import { CDN_CACHE } from "@/lib/cdn";
import { templateHtml } from "@/lib/template-file";

/** Downloads a template as one self-contained index.html. */
export async function GET(_req: Request, { params }: RouteContext<"/raw/templates/[slug]">) {
  const { slug } = await params;
  const html = await templateHtml(slug);
  if (html == null) return new Response("Not found", { status: 404 });
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Content-Disposition": `attachment; filename="${slug}.html"`, ...CDN_CACHE },
  });
}
