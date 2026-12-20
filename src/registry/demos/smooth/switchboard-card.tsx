"use client";

import SwitchboardCard from "@/registry/aistack/smooth/switchboard-card";

export default function SwitchboardCardDemo() {
  return (
    <SwitchboardCard
      columns={14}
      randomLights
      rows={5}
      subtitle="Build activity"
      title="Deployments"
      variant="default"
    />
  );
}
