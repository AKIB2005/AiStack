import { buildSample, CDN_CACHE } from "@/lib/cdn";
import { PROMPTS } from "@/content/prompts";

export function generateStaticParams() {
  return buildSample(
    PROMPTS.map((p) => ({ slug: p.slug })),
  );
}

export async function GET(_req: Request, { params }: RouteContext<"/raw/prompts/[slug]">) {
  const { slug } = await params;
  const prompt = PROMPTS.find((p) => p.slug === slug);
  if (!prompt) return new Response("Not found", { status: 404 });
  return new Response(prompt.prompt, { headers: { "Content-Type": "text/plain; charset=utf-8", ...CDN_CACHE } });
}
