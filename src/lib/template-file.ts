import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getResource } from "@/content";

/**
 * The HTML of a live template, read from template-files/<slug>.html (written by
 * scripts/build-registry.mts and shipped only with the routes that serve it).
 * Hidden or unknown templates return null.
 */
export async function templateHtml(slug: string): Promise<string | null> {
  const r = await getResource("templates", slug);
  if (r?.kind !== "templates") return null;
  return readFile(join(process.cwd(), "template-files", `${slug}.html`), "utf8").catch(() => null);
}
