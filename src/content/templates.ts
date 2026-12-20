import type { DesignExport, Origin, TemplateResource } from "./types";
import { PACKS } from "./packs.generated";

interface PackTemplate {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  featured?: boolean;
  bytes?: number;
  design?: DesignExport;
  origin?: Origin;
}

/** Website templates (src/content/data/templates/*.json). Their HTML is served from template-files/, not bundled. */
export const TEMPLATES: TemplateResource[] = (PACKS.templates as PackTemplate[]).map((x) => ({
  kind: "templates",
  source: "aistack",
  added: "2026-12-21",
  ...x,
  tags: x.tags ?? [],
}));
