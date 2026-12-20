/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useState } from "react";
import { CircleAlert, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Banner,
  BannerAction,
  BannerClose,
  BannerIcon,
  BannerTitle,
} from "@/registry/aistack/forge/site-banner";

export default function SiteBannerDemo() {
  const [key, setKey] = useState(0);
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-3" key={key}>
      <Banner inset>
        <BannerIcon icon={Sparkles} />
        <BannerTitle>Launch week: a new feature every day.</BannerTitle>
        <BannerAction>See what&apos;s new</BannerAction>
        <BannerClose />
      </Banner>
      <Banner inset className="bg-amber-500 text-amber-950">
        <BannerIcon icon={CircleAlert} />
        <BannerTitle>Scheduled maintenance Sunday 02:00 UTC.</BannerTitle>
        <BannerClose />
      </Banner>
      <Button size="sm" variant="ghost" onClick={() => setKey((k) => k + 1)}>
        Reset banners
      </Button>
    </div>
  );
}
