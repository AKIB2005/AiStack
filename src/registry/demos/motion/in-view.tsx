"use client";

import { InView } from "@/registry/aistack/motion/in-view";

export default function InViewDemo() {
  return (
    <div className="h-[340px] w-full max-w-md overflow-auto rounded-lg border border-border">
      <div className="py-12 text-center text-sm text-muted-foreground">Scroll down</div>
      <div className="flex h-[500px] items-end justify-center px-6 pb-24">
        <InView
          variants={{
            hidden: { opacity: 0, y: 100, filter: "blur(4px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)" },
          }}
          viewOptions={{ margin: "0px 0px -200px 0px" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <p className="max-w-96 text-sm text-foreground">
            <strong className="font-medium">Content that arrives as you read.</strong> Wrap any
            block and it fades, slides and sharpens into place the moment it enters the viewport.
          </p>
        </InView>
      </div>
    </div>
  );
}
