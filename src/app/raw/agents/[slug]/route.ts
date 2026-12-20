import { buildSample, CDN_CACHE } from "@/lib/cdn";
import { AGENTS } from "@/content/agents";
import { getResource } from "@/content";

export function generateStaticParams() {
  return buildSample(
    AGENTS.map((a) => ({ slug: a.slug })),
  );
}

export async function GET(_req: Request, { params }: RouteContext<"/raw/agents/[slug]">) {
  const { slug } = await params;
  const found = await getResource("agents", slug);
  const agent = found?.kind === "agents" ? found : undefined;
  if (!agent) return new Response("Not found", { status: 404 });
  return new Response(agent.content, { headers: { "Content-Type": "text/markdown; charset=utf-8", ...CDN_CACHE } });
}
