"use client";

import { PlusIcon } from "lucide-react";
import {
  MorphingDialog,
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogDescription,
  MorphingDialogImage,
  MorphingDialogSubtitle,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from "@/registry/aistack/motion/morphing-dialog";

const LAMP = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs><rect width="400" height="260" fill="#fafaf9"/><circle cx="250" cy="80" r="70" fill="url(#g)" opacity=".35"/><path d="M160 220 h80" stroke="#44403c" stroke-width="8" stroke-linecap="round"/><path d="M200 220 L170 140 L240 90" stroke="#57534e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M225 70 l45 25 -20 30 -45 -25z" fill="#292524"/></svg>`,
)}`;

export default function MorphingDialogDemo() {
  return (
    <MorphingDialog transition={{ type: "spring", bounce: 0.05, duration: 0.25 }}>
      <MorphingDialogTrigger
        style={{ borderRadius: "12px" }}
        className="flex max-w-[270px] flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900"
      >
        <MorphingDialogImage src={LAMP} alt="A brass desk lamp with a double arm" className="h-48 w-full object-cover" />
        <div className="flex grow flex-row items-end justify-between px-3 py-2">
          <div>
            <MorphingDialogTitle className="text-zinc-950 dark:text-zinc-50">Arc Desk Lamp</MorphingDialogTitle>
            <MorphingDialogSubtitle className="text-zinc-700 dark:text-zinc-400">Studio Halden</MorphingDialogSubtitle>
          </div>
          <span
            className="relative ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-zinc-950/10 text-zinc-500 dark:border-zinc-50/10"
            aria-hidden
          >
            <PlusIcon size={12} />
          </span>
        </div>
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent
          style={{ borderRadius: "24px" }}
          className="pointer-events-auto relative flex h-auto w-full flex-col overflow-hidden border border-zinc-950/10 bg-white sm:w-[500px] dark:border-zinc-50/10 dark:bg-zinc-900"
        >
          <MorphingDialogImage src={LAMP} alt="A brass desk lamp with a double arm" className="h-full w-full" />
          <div className="p-6">
            <MorphingDialogTitle className="text-2xl text-zinc-950 dark:text-zinc-50">Arc Desk Lamp</MorphingDialogTitle>
            <MorphingDialogSubtitle className="text-zinc-700 dark:text-zinc-400">Studio Halden</MorphingDialogSubtitle>
            <MorphingDialogDescription
              disableLayoutAnimation
              variants={{
                initial: { opacity: 0, scale: 0.8, y: 100 },
                animate: { opacity: 1, scale: 1, y: 0 },
                exit: { opacity: 0, scale: 0.8, y: 100 },
              }}
            >
              <p className="mt-2 text-zinc-500">
                A double-arm lamp in brushed brass and walnut. The counterweighted arm holds any angle
                without a clamp.
              </p>
              <p className="text-zinc-500">Hand-finished in small batches. Warm 2700K LED included.</p>
            </MorphingDialogDescription>
          </div>
          <MorphingDialogClose className="text-zinc-50" />
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}
