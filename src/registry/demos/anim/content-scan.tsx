"use client";

import ContentScan from "@/registry/aistack/anim/content-scan";

export default function ContentScanDemo() {
  return (
    <ContentScan
      content="In today's fast-paced digital landscape, it is important to note that leveraging cutting-edge solutions can unlock unparalleled value. Ultimately, teams that delve into these tools will be well positioned to navigate the ever-evolving world of work."
      highlightWords={[
        "fast-paced digital landscape",
        "it is important to note",
        "cutting-edge solutions",
        "unparalleled value",
        "delve into",
        "ever-evolving",
      ]}
      scanDuration={4}
      reverseDuration={1}
    />
  );
}
