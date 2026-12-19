"use client";

import Pricing from "@/registry/aistack/anim/pricing-plans";

export default function PricingPlansDemo() {
  return (
    <Pricing
      plans={[
        { name: "Free", monthlyPrice: "$0.00", yearlyPrice: "$0.00" },
        {
          name: "Starter",
          monthlyPrice: "$9.99",
          yearlyPrice: "$99.99",
          popular: true,
        },
        { name: "Pro", monthlyPrice: "$19.99", yearlyPrice: "$199.99" },
      ]}
      width="md"
      outerRadius="rounded"
      padding="medium"
    />
  );
}
