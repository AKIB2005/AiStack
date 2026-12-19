"use client";

import { Copy, Edit, Share2, Trash } from "lucide-react";
import SpeedDial from "@/registry/aistack/anim/speed-dial";

const actionButtons = [
  {
    icon: <Copy className="size-5" />,
    label: "Copy",
    key: "copy",
    action: () => {},
  },
  {
    icon: <Edit className="size-5" />,
    label: "Edit",
    key: "edit",
    action: () => {},
  },
  {
    icon: <Share2 className="size-5" />,
    label: "Share",
    key: "share",
    action: () => {},
  },
  {
    icon: <Trash className="size-5" />,
    label: "Delete",
    key: "delete",
    action: () => {},
  },
];

export default function SpeedDialDemo() {
  return (
    <SpeedDial
      direction="right"
      actionButtons={actionButtons}
      triggerLabel="Document actions"
    />
  );
}
