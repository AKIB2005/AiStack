"use client";

import { Inbox, PieChart, Wallet } from "lucide-react";
import FluidTabs from "@/registry/aistack/anim/fluid-tabs";

export default function FluidTabsDemo() {
  return (
    <FluidTabs defaultActiveIndex={2}>
      <FluidTabs.List aria-label="Fluid tabs">
        <FluidTabs.Tab>
          <FluidTabs.Icon>
            <Wallet aria-hidden />
          </FluidTabs.Icon>
          <FluidTabs.Label>Accounts</FluidTabs.Label>
        </FluidTabs.Tab>
        <FluidTabs.Tab>
          <FluidTabs.Icon>
            <Inbox aria-hidden />
          </FluidTabs.Icon>
          <FluidTabs.Label>Deposits</FluidTabs.Label>
        </FluidTabs.Tab>
        <FluidTabs.Tab>
          <FluidTabs.Icon>
            <PieChart aria-hidden />
          </FluidTabs.Icon>
          <FluidTabs.Label>Funds</FluidTabs.Label>
        </FluidTabs.Tab>
      </FluidTabs.List>
    </FluidTabs>
  );
}
