"use client";

import StaggeredCard from "@/registry/aistack/anim/staggered-link-card";

export default function StaggeredLinkCardDemo() {
  return (
    <div className="min-h-80 w-full">
      <StaggeredCard
        className="mx-auto"
        links={[
          { label: "Home", href: "#" },
          { label: "About", href: "#" },
          { label: "Pricing", href: "#" },
          { label: "Contact", href: "#" },
          { label: "Careers", href: "#" },
        ]}
        delay={0.06}
        openingDelay={0.1}
      />
    </div>
  );
}
