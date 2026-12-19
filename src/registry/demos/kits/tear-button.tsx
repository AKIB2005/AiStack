/* Copyright (c) 2025 kokonutUI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import TearButton from "@/registry/aistack/kits/tear-button";
import { Ticket, X } from "lucide-react";

export default function TearButtonDemo() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex flex-col items-center gap-6">
              <TearButton />
              <TearButton
                  confirmedDescription="20% off applied at checkout"
                  confirmedLabel="Coupon redeemed"
                  description="Tear off to use 20% off"
                  icon={<Ticket className="size-4" />}
                  label="Redeem coupon"
                  tone="muted"
              />
              <TearButton
                  confirmedDescription="Access until 14 November"
                  confirmedLabel="Plan cancelled"
                  description="Tear off to end your plan"
                  icon={<X className="size-4" />}
                  label="Cancel Pro plan"
                  tone="danger"
              />
          </div>
    </div>
  );
}
