"use client";

import CalorieCounter from "@/registry/aistack/anim/calorie-counter-widget";

export default function CalorieCounterWidgetDemo() {
  return <CalorieCounter goal={4000} fulfilled={120} />;
}
