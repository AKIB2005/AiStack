import { BASE_UI_NAMES } from "@/registry/generated";

const BASE = new Set(BASE_UI_NAMES);

/**
 * The file name an AiStack component gets in the user's components/ui folder.
 * Ours never take a standard shadcn name (button, card, accordion...), so
 * installing one can't overwrite the user's own base component.
 */
export function installedName(name: string) {
  return BASE.has(name) ? `aistack-${name}` : name;
}
