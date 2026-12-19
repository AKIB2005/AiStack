"use client";

import SleepTracker, {
  testSleepTrackerProps,
} from "@/registry/aistack/anim/sleep-tracker-widget";

export default function SleepTrackerWidgetDemo() {
  return <SleepTracker {...testSleepTrackerProps} />;
}
