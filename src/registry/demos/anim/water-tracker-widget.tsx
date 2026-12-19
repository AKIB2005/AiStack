"use client";

import WaterTracker from "@/registry/aistack/anim/water-tracker-widget";

export default function WaterTrackerWidgetDemo() {
  return <WaterTracker dailyGoal={2000} defaultIntake={500} sipMl={250} />;
}
