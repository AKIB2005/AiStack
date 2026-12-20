/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { CheckCircleIcon, UsersIcon } from "lucide-react";

import {
  Pill,
  PillAvatar,
  PillAvatarGroup,
  PillDelta,
  PillIcon,
  PillIndicator,
  PillStatus,
} from "@/registry/aistack/forge/pill-badge";

const avatar = (initials: string, color: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="${color}"/><text x="20" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="15" font-weight="600" fill="#fff">${initials}</text></svg>`,
  );

export default function PillBadgeDemo() {
  return (
    <div className="flex max-w-md flex-wrap items-center justify-center gap-3">
      <Pill>
        <PillAvatar fallback="MR" src={avatar("MR", "#6366f1")} />
        @maya.ruiz
      </Pill>
      <Pill>
        <PillStatus>
          <CheckCircleIcon className="text-emerald-500" size={12} />
          Passed
        </PillStatus>
        Checks
      </Pill>
      <Pill>
        <PillIndicator pulse variant="success" />
        Live
      </Pill>
      <Pill>
        <PillIndicator variant="error" />
        Build failed
      </Pill>
      <Pill>
        <PillDelta delta={12} />
        Up 12%
      </Pill>
      <Pill>
        <PillDelta delta={-4} />
        Down 4%
      </Pill>
      <Pill>
        <PillIcon icon={UsersIcon} />
        18 members
      </Pill>
      <Pill>
        <PillAvatarGroup>
          <PillAvatar fallback="AK" src={avatar("AK", "#0ea5e9")} />
          <PillAvatar fallback="JS" src={avatar("JS", "#f59e0b")} />
          <PillAvatar fallback="LP" src={avatar("LP", "#ec4899")} />
        </PillAvatarGroup>
        Reviewers
      </Pill>
    </div>
  );
}
