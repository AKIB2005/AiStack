/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useState } from "react";
import { format } from "date-fns";

import {
  MiniCalendar,
  MiniCalendarDay,
  MiniCalendarDays,
  MiniCalendarNavigation,
} from "@/registry/aistack/forge/mini-calendar";

export default function MiniCalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(() => new Date());
  return (
    <div className="flex flex-col items-center gap-4">
      <MiniCalendar value={date} onValueChange={setDate}>
        <MiniCalendarNavigation direction="prev" />
        <MiniCalendarDays>
          {(d) => <MiniCalendarDay date={d} key={d.toISOString()} />}
        </MiniCalendarDays>
        <MiniCalendarNavigation direction="next" />
      </MiniCalendar>
      <p className="text-sm text-muted-foreground">
        {date ? `Showing slots for ${format(date, "EEEE, MMMM d")}` : "Pick a day"}
      </p>
    </div>
  );
}
