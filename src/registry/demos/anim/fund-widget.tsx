"use client";

import FundWidget from "@/registry/aistack/anim/fund-widget";

export default function FundWidgetDemo() {
  return (
    <FundWidget
      funds={[
        { value: "2.7Cr", change: 12, label: "Stocks" },
        { value: "3.5Cr", change: -8, label: "Funds" },
        { value: "1.2Cr", change: 6, label: "Deposits" },
      ]}
    />
  );
}
