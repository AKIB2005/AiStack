/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import {
  Reel,
  ReelContent,
  ReelControls,
  ReelFooter,
  ReelImage,
  ReelItem,
  type ReelItem as ReelItemType,
  ReelNavigation,
  ReelNextButton,
  ReelPlayButton,
  ReelPreviousButton,
  ReelProgress,
} from "@/registry/aistack/forge/story-reel";

const scene = (from: string, to: string, sun: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="640" viewBox="0 0 360 640"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="360" height="640" fill="url(#s)"/><circle cx="250" cy="200" r="70" fill="${sun}" fill-opacity=".85"/><path d="M0 430 L90 330 L170 410 L250 300 L360 420 L360 640 L0 640Z" fill="#000" fill-opacity=".25"/><path d="M0 500 L120 410 L220 480 L300 430 L360 470 L360 640 L0 640Z" fill="#000" fill-opacity=".35"/></svg>`,
  );

const reels: ReelItemType[] = [
  { id: 1, type: "image", src: scene("#f97316", "#7c3aed", "#fde68a"), alt: "Mountain sunrise", title: "Mountain sunrise", description: "Day one of the ridge walk", duration: 4 },
  { id: 2, type: "image", src: scene("#0ea5e9", "#1e3a8a", "#e0f2fe"), alt: "Blue hour", title: "Blue hour", description: "Camp by the lake", duration: 4 },
  { id: 3, type: "image", src: scene("#22c55e", "#14532d", "#fef9c3"), alt: "Forest trail", title: "Forest trail", description: "Back down through the pines", duration: 4 },
];

export default function StoryReelDemo() {
  return (
    <div className="h-[360px] w-[203px] overflow-hidden rounded-2xl">
      <Reel data={reels}>
        <ReelProgress />
        <ReelContent>
          {(reel) => (
            <ReelItem>
              <ReelImage alt={reel.alt ?? ""} duration={reel.duration} src={reel.src} />
              <ReelFooter className="pb-14">
                <div className="text-white">
                  <h3 className="text-base font-semibold">{reel.title}</h3>
                  <p className="text-xs opacity-90">{reel.description}</p>
                </div>
              </ReelFooter>
            </ReelItem>
          )}
        </ReelContent>
        <ReelNavigation />
        <ReelControls>
          <ReelPreviousButton />
          <ReelPlayButton />
          <ReelNextButton />
        </ReelControls>
      </Reel>
    </div>
  );
}
