/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

export type LinkPreviewProps = ComponentProps<typeof HoverCard>;

export const LinkPreview = (props: LinkPreviewProps) => {
  return <HoverCard {...props} />;
};

export type LinkPreviewContentProps = ComponentProps<typeof HoverCardContent>;

export const LinkPreviewContent = (props: LinkPreviewContentProps) => (
  <HoverCardContent {...props} />
);

export type LinkPreviewTriggerProps = ComponentProps<typeof HoverCardTrigger>;

export const LinkPreviewTrigger = (props: LinkPreviewTriggerProps) => (
  <HoverCardTrigger {...props} />
);

export type LinkPreviewTitleProps = ComponentProps<"p">;

export const LinkPreviewTitle = ({ className, ...props }: LinkPreviewTitleProps) => {
  return (
    <p className={cn("truncate font-semibold text-sm", className)} {...props} />
  );
};

export type LinkPreviewDescriptionProps = ComponentProps<"p">;

export const LinkPreviewDescription = ({
  className,
  ...props
}: LinkPreviewDescriptionProps) => {
  return (
    <p
      className={cn("line-clamp-2 text-muted-foreground text-sm", className)}
      {...props}
    />
  );
};

export type LinkPreviewImageProps = ComponentProps<"img">;

export const LinkPreviewImage = ({
  className,
  alt,
  ...props
}: LinkPreviewImageProps) => (
  <img
    alt={alt ?? ""}
    className={cn(
      "mb-4 aspect-[120/63] w-full rounded-md border object-cover",
      className
    )}
    {...props}
  />
);
