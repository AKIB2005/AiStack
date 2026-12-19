/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import type React from "react";

import { cn } from "@/lib/utils";


export interface MetisTextProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  as?: "span" | "a" | "p";
  /**
   * When true, the underline reacts to an ancestor with `.group` on
   * `:hover` / `:focus-visible` — useful inside card links.
   * @default false
   */
  groupHover?: boolean;
  /** Classes for the inner label wrapper — put `truncate` / `line-clamp-*` here. */
  labelClassName?: string;
}

/**
 * Codrops Metis underline — scaleX reveal with flipped transform-origin on enter/exit.
 * Keep truncation on `labelClassName`, not the root, so the line is not clipped.
 */
export default function MetisText({
  children,
  as: Tag = "span",
  groupHover = false,
  className,
  labelClassName,
  ...props
}: MetisTextProps) {
  return (
    <Tag
      className={cn(
        "draw-underline relative inline-block max-w-full",
        groupHover && "draw-underline--group",
        className,
      )}
      {...props}
    >
      <span className={cn("block", labelClassName)}>{children}</span>
    </Tag>
  );
}
