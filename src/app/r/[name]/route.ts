import { buildSample, CDN_CACHE } from "@/lib/cdn";
import { COMPONENTS } from "@/content/components";
import { getResource } from "@/content";
import { REGISTRY_SOURCES } from "@/registry/generated";
import { SITE } from "@/lib/utils";
import { installedName } from "@/lib/install-name";

/**
 * shadcn registry items for every AiStack component:
 *   npx shadcn add <site>/r/<name>.json
 * Imports of other AiStack components become registry dependencies on this
 * registry; imports of shadcn/ui base components become dependencies on the
 * official shadcn registry, so the CLI installs everything a file needs.
 */
export function generateStaticParams() {
  return buildSample(
    Object.keys(REGISTRY_SOURCES).map((name) => ({ name: `${name}.json` })),
  );
}

const OWN = /(["'])@\/registry\/aistack\/(?:[\w-]+\/)*([\w-]+)\1/g;
const BASE_UI = /(["'])@\/components\/ui\/([\w-]+)\1/g;
const HOOKS = /(["'])@\/hooks\/([\w-]+)\1/g;

export async function GET(_req: Request, { params }: RouteContext<"/r/[name]">) {
  const name = (await params).name.replace(/\.json$/, "");
  const src = REGISTRY_SOURCES[name];
  const classic = name.endsWith("-classic");
  const meta = COMPONENTS.find((c) => c.localId === (classic ? name.slice(0, -"-classic".length) : name));
  // Components an admin hid are not installable either.
  if (!src || (meta && !(await getResource("components", meta.slug)))) return Response.json({ error: "Not found" }, { status: 404 });

  const registryDependencies = new Set<string>();
  const content = src.code
    .replace(OWN, (_m, q: string, dep: string) => {
      if (dep !== name) registryDependencies.add(`${SITE.url}/r/${dep}.json`);
      return `${q}@/components/ui/${installedName(dep)}${q}`;
    })
    .replace(BASE_UI, (m, _q: string, dep: string) => {
      registryDependencies.add(dep);
      return m;
    })
    .replace(HOOKS, (m, _q: string, dep: string) => {
      registryDependencies.add(dep);
      return m;
    });

  return Response.json(
    {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name,
      type: "registry:ui",
      title: meta ? (classic ? `${meta.title} (classic)` : meta.title) : name,
      description: meta?.summary ?? "",
      dependencies: src.dependencies,
      registryDependencies: [...registryDependencies],
      ...(meta?.cssVars ? { cssVars: meta.cssVars } : {}),
      ...(meta?.css ? { css: meta.css } : {}),
      files: [{ path: `registry/aistack/${installedName(name)}${src.file.slice(src.file.lastIndexOf("."))}`, type: "registry:ui", content }],
    },
    { headers: { "Access-Control-Allow-Origin": "*", ...CDN_CACHE } },
  );
}
