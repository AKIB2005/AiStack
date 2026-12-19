"use client";

import { motion } from "motion/react";
import { useState } from "react";
import {
  Disclosure,
  DisclosureContent,
  DisclosureTrigger,
} from "@/registry/aistack/motion/disclosure";

const transition = { type: "spring", stiffness: 26.7, damping: 4.1, mass: 0.2 } as const;

export default function DisclosureDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative h-[340px] w-[280px] overflow-hidden rounded-xl">
      <div onClick={() => setIsOpen(!isOpen)} className="h-full w-full">
        <motion.div
          className="h-full w-full bg-gradient-to-b from-sky-300 via-indigo-400 to-slate-800"
          animate={isOpen ? "expanded" : "collapsed"}
          variants={{
            collapsed: { scale: 1, filter: "blur(0px)" },
            expanded: { scale: 1.1, filter: "blur(3px)" },
          }}
          transition={transition}
        />
      </div>
      <Disclosure
        onOpenChange={setIsOpen}
        open={isOpen}
        className="absolute right-0 bottom-0 left-0 rounded-xl bg-zinc-900 px-4 pt-2 dark:bg-zinc-50"
        variants={{
          collapsed: { opacity: 0, y: 0 },
          expanded: { opacity: 1, y: 0 },
        }}
        transition={transition}
      >
        <DisclosureTrigger>
          <button
            className="w-full pb-2 text-left text-sm font-medium text-white dark:text-zinc-900"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
          >
            Alpine Trail Series
          </button>
        </DisclosureTrigger>
        <DisclosureContent>
          <div className="flex flex-col pb-4 text-[13px] text-zinc-300 dark:text-zinc-700">
            <p>Three days above the clouds.</p>
            <p className="line-clamp-3">
              A photo journal from a 42 km loop through high passes, glacier lakes and quiet huts at
              2,000 meters, shot over one long summer weekend.
            </p>
            <button
              className="mt-3 w-full rounded-[4px] border border-zinc-700 bg-zinc-900 px-4 py-1 text-zinc-50 transition-colors duration-300 hover:bg-zinc-800"
              type="button"
            >
              Read the story
            </button>
          </div>
        </DisclosureContent>
      </Disclosure>
    </div>
  );
}
