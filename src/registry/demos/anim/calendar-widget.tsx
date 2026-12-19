"use client";

import CalendarWidget from "@/registry/aistack/anim/calendar-widget";

export default function CalendarWidgetDemo() {
  return (
    <CalendarWidget
      initialSelectedDate={1}
      initialShowEvents
      eventsData={[
        { date: 3, title: "Project Review", time: "10:00 - 11:00 AM" },
        { date: 3, title: "Project discussion", time: "11:00 - 12:00 AM" },
        { date: 5, title: "Client Meeting", time: "9:00 - 9:45 AM" },
        { date: 18, title: "Walk", time: "6:00 - 7:00 AM" },
      ]}
      month={3}
      year={2023}
    />
  );
}
