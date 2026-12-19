import { buildSample, CDN_CACHE } from "@/lib/cdn";
import { SKILLS } from "@/content/skills";
import { withSite } from "@/content";

export function generateStaticParams() {
  return buildSample(
    SKILLS.filter((s) => s.skillMd).map((s) => ({ slug: s.slug })),
  );
}

export async function GET(_req: Request, { params }: RouteContext<"/raw/skills/[slug]">) {
  const { slug } = await params;
  const skill = SKILLS.find((s) => s.slug === slug);
  if (!skill?.skillMd) return new Response("Not found", { status: 404 });
  return new Response(withSite(skill.skillMd), { headers: { "Content-Type": "text/markdown; charset=utf-8", ...CDN_CACHE } });
}
