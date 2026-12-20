/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { ArrowUpRightIcon } from "lucide-react";

import {
  Announcement,
  AnnouncementTag,
  AnnouncementTitle,
} from "@/registry/aistack/forge/announcement-badge";

const items = [
  { tag: "New", title: "Agent runs now stream live", className: "" },
  { tag: "Beta", title: "Bring your own model keys", className: "bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-100" },
  { tag: "Shipped", title: "Usage exports in CSV", className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-100" },
  { tag: "Heads up", title: "Plan limits change on May 1", className: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-100" },
];

export default function AnnouncementBadgeDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      {items.map((item, i) => (
        <Announcement key={item.tag} themed={i > 0} className={item.className}>
          <AnnouncementTag>{item.tag}</AnnouncementTag>
          <AnnouncementTitle>
            {item.title}
            <ArrowUpRightIcon className="shrink-0 opacity-70" size={16} />
          </AnnouncementTitle>
        </Announcement>
      ))}
    </div>
  );
}
