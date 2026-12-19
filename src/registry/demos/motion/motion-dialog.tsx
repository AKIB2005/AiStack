"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/aistack/motion/motion-dialog";

export default function MotionDialogDemo() {
  return (
    <Dialog>
      <DialogTrigger className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90">
        Join the waitlist
      </DialogTrigger>
      <DialogContent className="w-full max-w-md rounded-xl bg-background p-6">
        <DialogHeader>
          <DialogTitle className="text-foreground">Join the waitlist</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Enter your email address to receive updates when we launch.
          </DialogDescription>
        </DialogHeader>
        <form className="mt-6 flex flex-col space-y-4" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="waitlist-email" className="sr-only">
            Email
          </label>
          <input
            id="waitlist-email"
            type="email"
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-hidden focus:ring-2 focus:ring-ring/30"
            placeholder="you@company.com"
          />
          <button
            className="inline-flex items-center justify-center self-end rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            type="submit"
          >
            Join now
          </button>
        </form>
        <DialogClose />
      </DialogContent>
    </Dialog>
  );
}
