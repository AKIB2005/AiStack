"use client";

import ShiftTabs from "@/registry/aistack/anim/shift-tabs";

export default function ShiftTabsDemo() {
  return (
    <ShiftTabs defaultActiveIndex={0}>
      <ShiftTabs.List aria-label="Shift tabs">
        <ShiftTabs.Tab label="Issues">
          <ShiftTabs.Label>Issues</ShiftTabs.Label>
        </ShiftTabs.Tab>
        <ShiftTabs.Tab label="Pull Requests">
          <ShiftTabs.Label>Pull Requests</ShiftTabs.Label>
        </ShiftTabs.Tab>
        <ShiftTabs.Tab label="Actions">
          <ShiftTabs.Label>Actions</ShiftTabs.Label>
        </ShiftTabs.Tab>
        <ShiftTabs.Tab label="Projects">
          <ShiftTabs.Label>Projects</ShiftTabs.Label>
        </ShiftTabs.Tab>
      </ShiftTabs.List>
    </ShiftTabs>
  );
}
