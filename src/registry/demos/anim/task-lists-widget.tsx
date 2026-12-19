"use client";

import Reminder from "@/registry/aistack/anim/task-lists-widget";

export default function TaskListsWidgetDemo() {
  return (
    <Reminder
      title="Today"
      buckets={[
        {
          label: "Work",
          count: 2,
          className: "bg-violet-200 dark:bg-violet-500/35",
        },
        {
          label: "Personal",
          count: 1,
          className: "bg-emerald-200 dark:bg-emerald-500/35",
        },
      ]}
      nextLabel="Engineering standup in 30 min"
    />
  );
}
