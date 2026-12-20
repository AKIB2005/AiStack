/* Copyright (c) 2025 Tremor. Apache License 2.0. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { RiAlertFill, RiCheckboxCircleFill, RiInformationFill } from "@remixicon/react";

import { Callout } from "@/registry/aistack/dash/callout";

export default function CalloutDemo() {
  return (
    <div className="w-full max-w-md space-y-3">
      <Callout title="Usage report ready" icon={RiInformationFill}>
        Your March usage summary is ready to download from the billing page.
      </Callout>
      <Callout title="Payment method expiring" variant="warning" icon={RiAlertFill}>
        The card ending in 4242 expires next month. Update it to avoid interruptions.
      </Callout>
      <Callout title="Deployment succeeded" variant="success" icon={RiCheckboxCircleFill}>
        Build 1.8.2 is live in production.
      </Callout>
    </div>
  );
}
