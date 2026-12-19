"use client";

import { Source, SourceContent, SourceTrigger } from "@/registry/aistack/chat/source-citation";

export default function SourceCitationDemo() {
  return (
    <p className="max-w-md text-sm leading-7 text-foreground">
      Container queries let a component respond to its own width rather than the viewport{" "}
      <Source href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries">
        <SourceTrigger label={1} />
        <SourceContent
          showFavicon={false}
          title="CSS container queries"
          description="Apply styles based on the size of an element's container instead of the viewport."
        />
      </Source>{" "}
      and are supported in every modern browser{" "}
      <Source href="https://web.dev/blog/cq-stable">
        <SourceTrigger label={2} />
        <SourceContent
          showFavicon={false}
          title="Container queries land in stable browsers"
          description="Size container queries are now available in all major browser engines."
        />
      </Source>
      .
    </p>
  );
}
