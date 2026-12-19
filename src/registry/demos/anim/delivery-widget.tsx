"use client";

import DeliveryCard from "@/registry/aistack/anim/delivery-widget";

export default function DeliveryWidgetDemo() {
  return (
    <DeliveryCard
      progress={62}
      arrivalTime="12:40"
      location="Mission District"
      timeAgo="8 min"
      simulateProgress={false}
    />
  );
}
