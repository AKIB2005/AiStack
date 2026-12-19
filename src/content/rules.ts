import type { RuleResource } from "./types";
import { PACKS } from "./packs.generated";

interface PackRule {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  featured?: boolean;
  content: string;
  filename: string;
}

/** Agent rules (src/content/data/rules/*.json): CLAUDE.md, AGENTS.md, Cursor and Copilot instructions. */
export const RULES: RuleResource[] = (PACKS.rules as PackRule[]).map((x) => ({
  kind: "rules",
  source: "aistack",
  added: "2026-12-19",
  ...x,
  tags: x.tags ?? [],
}));

export const ruleInstall = (slug: string, filename: string) => {
  const dir = filename.includes("/") ? filename.split("/").slice(0, -1).join("/") : "";
  return `${dir ? `mkdir -p ${dir} && ` : ""}curl -fsSL {{SITE}}/raw/rules/${slug} -o ${filename}`;
};
