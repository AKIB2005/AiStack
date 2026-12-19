"use client";

import CalendarEvent from "@/registry/aistack/anim/calendar-event-widget";

const workdayEvents = [
  {
    title: "Design critique",
    time: "10:00 – 10:45",
    variant: "violet" as const,
  },
  { title: "Lunch with Alex", time: "12:30 – 1:15", variant: "cyan" as const },
  { title: "Ship review", time: "3:00 – 4:00", variant: "emerald" as const },
  { title: "Yoga", time: "6:30 – 7:30", variant: "amber" as const },
];

export default function CalendarEventWidgetDemo() {
  return <CalendarEvent date={new Date(2026, 4, 30)} events={workdayEvents} />;
}
