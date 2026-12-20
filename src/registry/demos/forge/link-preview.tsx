/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import {
  LinkPreview,
  LinkPreviewContent,
  LinkPreviewDescription,
  LinkPreviewImage,
  LinkPreviewTitle,
  LinkPreviewTrigger,
} from "@/registry/aistack/forge/link-preview";

const cover =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="336" viewBox="0 0 640 336"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><rect width="640" height="336" fill="url(#g)"/><circle cx="520" cy="70" r="120" fill="#fff" fill-opacity=".12"/><text x="48" y="190" font-family="system-ui,sans-serif" font-size="56" font-weight="700" fill="#fff">Field Notes</text><text x="48" y="236" font-family="system-ui,sans-serif" font-size="24" fill="#fff" fill-opacity=".8">Writing about building small tools</text></svg>',
  );

export default function LinkPreviewDemo() {
  return (
    <p className="max-w-sm text-center text-sm text-muted-foreground">
      Read the full write-up on{" "}
      <LinkPreview closeDelay={0} openDelay={0}>
        <LinkPreviewTrigger asChild>
          <a className="font-medium text-primary underline underline-offset-4" href="#">
            Field Notes
          </a>
        </LinkPreviewTrigger>
        <LinkPreviewContent className="w-80">
          <LinkPreviewImage src={cover} alt="Field Notes cover" />
          <LinkPreviewTitle>Field Notes</LinkPreviewTitle>
          <LinkPreviewDescription>
            Essays on shipping small, sharp tools, from first sketch to launch day.
          </LinkPreviewDescription>
        </LinkPreviewContent>
      </LinkPreview>{" "}
      before you start.
    </p>
  );
}
