"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Eye, EyeOff, ExternalLink, RotateCcw, Trash2 } from "lucide-react";
import type { Kind } from "@/content/types";
import { deleteForever, moveToBin, restoreFromBin, setHidden } from "../../../actions";
import { Btn } from "../../../_components/fields";
import { report } from "../../resource-table";

export function ItemActions({ kind, slug, title, off, deleted }: { kind: Kind; slug: string; title: string; off: boolean; deleted: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const ref = [{ kind, slug }];

  if (deleted)
    return (
      <>
        <Btn
          variant="primary"
          disabled={pending}
          onClick={() =>
            start(async () => {
              if (report(await restoreFromBin(ref))) router.refresh();
            })
          }
        >
          <RotateCcw className="size-4" /> Restore
        </Btn>
        <Btn
          variant="danger"
          disabled={pending}
          onClick={() => {
            if (!confirm(`Delete "${title}" for good? Its likes, saves and views are deleted too. This can't be undone.`)) return;
            start(async () => {
              if (report(await deleteForever(ref))) router.push("/admin/trash");
            });
          }}
        >
          <Trash2 className="size-4" /> Delete forever
        </Btn>
      </>
    );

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
            if (report(await setHidden(ref, !off))) router.refresh();
          })
        }
      >
        {off ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
        {off ? "Make live" : "Hide"}
      </Btn>
      <Btn
        variant="danger"
        disabled={pending}
        onClick={() =>
          start(async () => {
            if (report(await moveToBin(ref))) router.push("/admin/resources");
          })
        }
      >
        <Trash2 className="size-4" /> Delete
      </Btn>
    </>
  );
}
