import { z } from "zod";
import { KIND_IDS, type Kind } from "@/content";

/** A catalog item reference sent by the browser. */
export const ItemRef = z.object({
  kind: z.enum(KIND_IDS as [Kind, ...Kind[]]),
  slug: z.string().min(1).max(200),
});
