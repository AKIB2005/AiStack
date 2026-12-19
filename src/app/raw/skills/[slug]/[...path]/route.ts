import { buildSample, CDN_CACHE } from "@/lib/cdn";
import { SKILLS } from "@/content/skills";

/** Extra files of a hosted skill: /raw/skills/<slug>/<path inside the skill folder>. */
export function generateStaticParams() {
  return buildSample(
    SKILLS.flatMap((s) => (s.files ?? []).map((f) => ({ slug: s.slug, path: f.path.split("/") }))),
  );
}

export async function GET(_req: Request, { params }: RouteContext<"/raw/skills/[slug]/[...path]">) {
  const { slug, path } = await params;
  const file = SKILLS.find((s) => s.slug === slug)?.files?.find((f) => f.path === path.join("/"));
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(file.content, { headers: { "Content-Type": "text/plain; charset=utf-8", ...CDN_CACHE } });
}
