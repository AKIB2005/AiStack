/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import {
  Stories,
  StoriesContent,
  Story,
  StoryAuthor,
  StoryAuthorImage,
  StoryAuthorName,
  StoryImage,
  StoryOverlay,
  StoryTitle,
} from "@/registry/aistack/forge/stories-carousel";

const scene = (from: string, to: string, sun: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="640" viewBox="0 0 360 640"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="360" height="640" fill="url(#s)"/><circle cx="250" cy="200" r="70" fill="${sun}" fill-opacity=".85"/><path d="M0 430 L90 330 L170 410 L250 300 L360 420 L360 640 L0 640Z" fill="#000" fill-opacity=".25"/><path d="M0 500 L120 410 L220 480 L300 430 L360 470 L360 640 L0 640Z" fill="#000" fill-opacity=".35"/></svg>`,
  );

const stories = [
  { id: 1, author: "Alex Johnson", fallback: "AJ", title: "Mountain sunrise", preview: scene("#f97316", "#7c3aed", "#fde68a") },
  { id: 2, author: "Sara Chen", fallback: "SC", title: "Blue hour", preview: scene("#0ea5e9", "#1e3a8a", "#e0f2fe") },
  { id: 3, author: "Mike Ortiz", fallback: "MO", title: "Forest trail", preview: scene("#22c55e", "#14532d", "#fef9c3") },
  { id: 4, author: "Emma Wilson", fallback: "EW", title: "Desert road", preview: scene("#f59e0b", "#9a3412", "#fff7ed") },
  { id: 5, author: "David Kim", fallback: "DK", title: "Night city", preview: scene("#312e81", "#020617", "#c7d2fe") },
];

export default function StoriesCarouselDemo() {
  return (
    <div className="w-full max-w-[540px]">
      <Stories>
        <StoriesContent>
          {stories.map((story) => (
            <Story className="aspect-[3/4] w-[160px]" key={story.id}>
              <StoryImage alt={story.title} src={story.preview} />
              <StoryOverlay side="top" />
              <StoryOverlay side="bottom" />
              <StoryTitle className="truncate text-sm font-medium">{story.title}</StoryTitle>
              <StoryAuthor>
                <StoryAuthorImage fallback={story.fallback} name={story.author} />
                <StoryAuthorName>{story.author}</StoryAuthorName>
              </StoryAuthor>
            </Story>
          ))}
        </StoriesContent>
      </Stories>
    </div>
  );
}
