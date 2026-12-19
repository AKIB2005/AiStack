"use client";

import NoticeCard from "@/registry/aistack/anim/notice-card";

export default function NoticeCardDemo() {
  return (
    <NoticeCard
      acceptText="Accept"
      title="To your attention!"
      description="Due to severe weather conditions, we will be closed from 11th to 14th of January."
    />
  );
}
