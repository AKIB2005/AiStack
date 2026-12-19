"use client";

import SwipeButton from "@/registry/aistack/anim/swipe-to-confirm";

export default function SwipeToConfirmDemo() {
  return (
    <SwipeButton
      className=""
      secondText="Get access"
      firstText="Get access"
      firstClass="bg-orange-500 text-white"
      secondClass="bg-red-500 text-white"
    />
  );
}
