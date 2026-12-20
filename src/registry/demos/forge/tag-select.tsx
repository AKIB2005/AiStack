/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useState } from "react";
import { CheckIcon } from "lucide-react";

import {
  Tags,
  TagsContent,
  TagsEmpty,
  TagsGroup,
  TagsInput,
  TagsItem,
  TagsList,
  TagsTrigger,
  TagsValue,
} from "@/registry/aistack/forge/tag-select";

const tags = [
  { id: "bug", label: "Bug" },
  { id: "feature", label: "Feature" },
  { id: "design", label: "Design" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "docs", label: "Docs" },
  { id: "urgent", label: "Urgent" },
  { id: "good-first-issue", label: "Good first issue" },
];

export default function TagSelectDemo() {
  const [selected, setSelected] = useState<string[]>(["feature", "frontend"]);

  const toggle = (value: string) =>
    setSelected((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));

  return (
    <Tags className="max-w-[300px]">
      <TagsTrigger>
        {selected.map((tag) => (
          <TagsValue key={tag} onRemove={() => toggle(tag)}>
            {tags.find((t) => t.id === tag)?.label}
          </TagsValue>
        ))}
      </TagsTrigger>
      <TagsContent>
        <TagsInput placeholder="Search labels..." />
        <TagsList>
          <TagsEmpty />
          <TagsGroup>
            {tags.map((tag) => (
              <TagsItem key={tag.id} onSelect={toggle} value={tag.id}>
                {tag.label}
                {selected.includes(tag.id) && <CheckIcon className="text-muted-foreground" size={14} />}
              </TagsItem>
            ))}
          </TagsGroup>
        </TagsList>
      </TagsContent>
    </Tags>
  );
}
