import { COMPONENTS } from "@/content/components";
import { REGISTRY_SOURCES } from "@/registry/generated";

/** shadcn registry items for AiStack components: npx shadcn add <site>/r/<name>.json */
export function generateStaticParams() {
  return Object.keys(REGISTRY_SOURCES).map((name) => ({ name: `${name}.json` }));
}

export async function GET(_req: Request, { params }: RouteContext<"/r/[name]">) {
  const name = (await params).name.replace(/\.json$/, "");
  const src = REGISTRY_SOURCES[name];
  const classic = name.endsWith("-classic");
  const meta = COMPONENTS.find((c) => c.localId === (classic ? name.slice(0, -"-classic".length) : name));
  if (!src || !meta) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(
    {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name,
      type: "registry:ui",
      title: classic ? `${meta.title} (classic)` : meta.title,
      description: meta.summary,
      dependencies: src.dependencies,
      files: [{ path: `registry/aistack/${src.file}`, type: "registry:ui", content: src.code }],
    },
    { headers: { "Access-Control-Allow-Origin": "*" } },
  );
}
