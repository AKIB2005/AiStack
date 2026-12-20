"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Eye, EyeOff, ExternalLink, Trash2 } from "lucide-react";
import type { Kind } from "@/content/types";
import { deleteCustom, setHidden } from "../../../actions";
import { Btn } from "../../../_components/fields";
import { report } from "../../resource-table";

export function ItemActions({ kind, slug, title, off, custom }: { kind: Kind; slug: string; title: string; off: boolean; custom: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <>
      {!off && (
        <a href={`/${kind}/${slug}`} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 text-sm font-semibold hover:border-brand hover:text-brand">
          <ExternalLink className="size-4" /> Open on site
        </a>
      )}
      <Btn
        disabled={pending}
        onClick={() =>
          start(async () => {
            if (report(await setHidden([{ kind, slug }], !off))) router.refresh();
          })
        }
      >
        {off ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
        {off ? "Make live" : "Hide"}
      </Btn>
      {(custom || !off) && (
        <Btn
          variant="danger"
          disabled={pending}
          onClick={() => {
            const msg = custom
              ? `Delete "${title}" for good? Its likes, saves and activity are deleted too.`
              : `Delete "${title}" from the site? It disappears from every page, search and install. You can restore it later from the Hidden filter.`;
            if (!confirm(msg)) return;
            start(async () => {
              if (report(await (custom ? deleteCustom(kind, slug) : setHidden([{ kind, slug }], true)))) router.push("/admin/resources");
            });
          }}
        >
          <Trash2 className="size-4" /> Delete
        </Btn>
      )}
    </>
  );
}
