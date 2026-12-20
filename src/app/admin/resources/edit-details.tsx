"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { getKind } from "@/content/taxonomy";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { resetOverride, saveOverride } from "../actions";
import { Btn, Field, Select, TextArea, TextInput, Toggle } from "../_components/fields";
import type { AdminItem } from "./data";
import { report } from "./resource-table";

export const parseTags = (s: string) => [...new Set(s.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean))].slice(0, 12);

type Editable = Pick<AdminItem, "kind" | "slug" | "title" | "summary" | "category" | "tags" | "featured" | "edited">;

/** Title, summary, category, tags and featured flag of a repo item. The code or content itself ships with the repo. */
export function DetailsForm({ item, onDone }: { item: Editable; onDone?: () => void }) {
  const router = useRouter();
  const [title, setTitle] = useState(item.title);
  const [summary, setSummary] = useState(item.summary);
  const [category, setCategory] = useState(item.category);
  const [tags, setTags] = useState(item.tags.join(", "));
  const [featured, setFeatured] = useState(item.featured);
  const [pending, start] = useTransition();
  const kind = getKind(item.kind);

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const ok = report(await saveOverride({ kind: item.kind, slug: item.slug, title, summary, category, tags: parseTags(tags), featured }));
          if (ok) {
            onDone?.();
            router.refresh();
          }
        });
      }}
    >
      <Field label="Title">
        <TextInput value={title} onChange={(e) => setTitle(e.target.value)} required minLength={2} maxLength={120} />
      </Field>
      <Field label="Summary" hint="One or two sentences shown on cards and in search.">
        <TextArea value={summary} onChange={(e) => setSummary(e.target.value)} required minLength={10} maxLength={400} className="min-h-20 font-sans text-sm" />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Category">
          <Select value={category} onChange={(e) => setCategory(e.target.value)}>
            {kind?.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Tags" hint="Comma separated, up to 12.">
          <TextInput value={tags} onChange={(e) => setTags(e.target.value)} />
        </Field>
      </div>
      <Toggle checked={featured} onChange={setFeatured} label="Featured" hint="Shown first in listings and on the home feed." />
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        {item.edited ? (
          <Btn
            variant="ghost"
            disabled={pending}
            onClick={() =>
              start(async () => {
                if (report(await resetOverride(item.kind, item.slug))) {
                  onDone?.();
                  router.refresh();
                }
              })
            }
          >
            Restore original
          </Btn>
        ) : (
          <span />
        )}
        <Btn type="submit" variant="primary" disabled={pending}>
          {pending ? "Saving…" : "Save changes"}
        </Btn>
      </div>
    </form>
  );
}

export function EditDetailsDialog({ item, onClose }: { item: AdminItem; onClose: () => void }) {
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit “{item.title}”</DialogTitle>
          <DialogDescription>Changes apply on top of the repo version and go live right away.</DialogDescription>
        </DialogHeader>
        <DetailsForm item={item} onDone={onClose} />
        <DialogFooter className="hidden" />
      </DialogContent>
    </Dialog>
  );
}
