"use client";

import { useState } from "react";
import ReminderScheduler from "@/registry/aistack/anim/reminder-scheduler";

export default function ReminderSchedulerDemo() {
  const [isRepeating, setIsRepeating] = useState(true);
  const [repeatInterval, setRepeatInterval] = useState("Weekly");

  const toggleRepeating = () => {
    setIsRepeating((prev) => !prev);
  };

  return (
    <ReminderScheduler
      isRepeating={isRepeating}
      toggleRepeating={toggleRepeating}
      repeatInterval={repeatInterval}
      setRepeatInterval={setRepeatInterval}
      daysOfWeek={["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]}
    />
  );
}
