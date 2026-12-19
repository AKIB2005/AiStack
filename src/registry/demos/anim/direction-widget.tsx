"use client";

import DirectionCard, {
  testDirectionProps,
} from "@/registry/aistack/anim/direction-widget";

export default function DirectionWidgetDemo() {
  return <DirectionCard {...testDirectionProps} duration={5000} />;
}
