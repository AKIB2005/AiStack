"use client";

import AlarmClock from "@/registry/aistack/anim/alarm-clock-widget";

export default function AlarmClockWidgetDemo() {
  return (
    <AlarmClock
      alarms={[
        { id: "weekday", time: "6:45 AM", schedule: "Weekdays" },
        { id: "gym", time: "7:15 AM", schedule: "Mon, Wed, Fri" },
      ]}
      defaultEnabledIds={["weekday"]}
    />
  );
}
