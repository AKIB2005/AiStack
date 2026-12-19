"use client";

import CaseStudyCard from "@/registry/aistack/anim/case-study-card";
import { scene } from "@/registry/aistack/anim/placeholder-images";

export default function CaseStudyCardDemo() {
  return (
    <CaseStudyCard
      title="How a small studio doubled its bookings with one weekly report"
      category="Case study"
      link="#"
      type="content"
      image={scene(0)}
    />
  );
}
