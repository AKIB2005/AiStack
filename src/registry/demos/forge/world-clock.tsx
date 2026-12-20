/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import {
  RelativeTime,
  RelativeTimeZone,
  RelativeTimeZoneDate,
  RelativeTimeZoneDisplay,
  RelativeTimeZoneLabel,
} from "@/registry/aistack/forge/world-clock";

const zones = [
  { label: "SFO", zone: "America/Los_Angeles" },
  { label: "NYC", zone: "America/New_York" },
  { label: "LON", zone: "Europe/London" },
  { label: "BLR", zone: "Asia/Kolkata" },
  { label: "TYO", zone: "Asia/Tokyo" },
];

export default function WorldClockDemo() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-background p-4">
      <p className="mb-3 text-sm font-medium text-foreground">Team hours</p>
      <RelativeTime>
        {zones.map(({ zone, label }) => (
          <RelativeTimeZone key={zone} zone={zone}>
            <RelativeTimeZoneLabel>{label}</RelativeTimeZoneLabel>
            <RelativeTimeZoneDate />
            <RelativeTimeZoneDisplay />
          </RelativeTimeZone>
        ))}
      </RelativeTime>
    </div>
  );
}
