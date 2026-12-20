import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { CDN_CACHE } from "@/lib/cdn";
import { SKILLS } from "@/content/skills";

/** Extra files of a hosted skill: /raw/skills/<slug>/<path inside the skill folder>. Contents live on disk in skill-files/. */
export async function GET(_req: Request, { params }: RouteContext<"/raw/skills/[slug]/[...path]">) {
  const { slug, path } = await params;
  const rel = path.join("/");
  // Only paths the skill lists are served, so the request can never reach outside skill-files/.
  const file = SKILLS.find((s) => s.slug === slug)?.files?.find((f) => f.path === rel);
  if (!file) return new Response("Not found", { status: 404 });
  const content = await readFile(join(process.cwd(), "skill-files", slug, rel), "utf8").catch(() => null);
  if (content === null) return new Response("Not found", { status: 404 });
  return new Response(content, { headers: { "Content-Type": "text/plain; charset=utf-8", ...CDN_CACHE } });
}
