"use client";

import ApertureReveal from "@/registry/aistack/anim/aperture-reveal";
import { scene } from "@/registry/aistack/anim/placeholder-images";

type SceneProps = {
  lead: string;
  trail: string;
  src: string;
  alt: string;
  text: string;
  action?: { label: string; href: string };
  hint?: string;
  viewportHeight?: number;
  length?: number;
};

const ridge: SceneProps = {
  lead: "Leave early,",
  trail: "arrive at first light",
  src: scene(0),
  alt: "Illustrated hills under a low sun",
  text: "The ridge trail opens two hours before sunrise. Start with a guide, reach the lookout as the valley fills with light, and be back down before the heat.",
  action: { label: "Plan the climb", href: "#plan" },
  hint: "Scroll",
  viewportHeight: 640,
};

function Scene({
  lead,
  trail,
  src,
  alt,
  text,
  action,
  hint,
  viewportHeight,
  length,
}: SceneProps) {
  return (
    <ApertureReveal viewportHeight={viewportHeight} length={length}>
      <ApertureReveal.Media>
        <img src={src} alt={alt} decoding="async" />
      </ApertureReveal.Media>
      <ApertureReveal.Headline>
        <ApertureReveal.Lead>{lead}</ApertureReveal.Lead>
        <ApertureReveal.Opening />
        <ApertureReveal.Trail>{trail}</ApertureReveal.Trail>
      </ApertureReveal.Headline>
      <ApertureReveal.Caption>
        <ApertureReveal.Text>{text}</ApertureReveal.Text>
        {action ? (
          <ApertureReveal.Action>
            <a href={action.href}>{action.label}</a>
          </ApertureReveal.Action>
        ) : null}
      </ApertureReveal.Caption>
      {hint ? <ApertureReveal.Hint>{hint}</ApertureReveal.Hint> : null}
    </ApertureReveal>
  );
}

export default function ApertureRevealDemo() {
  return <Scene {...ridge} />;
}
