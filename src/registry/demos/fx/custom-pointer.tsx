/* Copyright (c) 2023 Magic UI. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client"

import { motion } from "motion/react"

import { Pointer } from "@/registry/aistack/fx/custom-pointer"

export default function CustomPointerDemo() {
  return (
    <div className="grid w-full max-w-lg grid-cols-2 gap-4">
      <div className="border-border rounded-lg border p-4">
        <div className="relative flex h-36 flex-col items-center justify-center text-center">
          <h3 className="font-semibold">Animated pointer</h3>
          <p className="text-muted-foreground text-sm">Hover me</p>
        </div>
        <Pointer>
          <motion.div
            animate={{ scale: [0.8, 1, 0.8], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" className="text-pink-600">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="currentColor"
              />
            </svg>
          </motion.div>
        </Pointer>
      </div>
      <div className="border-border rounded-lg border p-4">
        <div className="relative flex h-36 flex-col items-center justify-center text-center">
          <h3 className="font-semibold">Colored pointer</h3>
          <p className="text-muted-foreground text-sm">Hover me</p>
        </div>
        <Pointer className="fill-blue-500" />
      </div>
      <div className="border-border rounded-lg border p-4">
        <div className="relative flex h-36 flex-col items-center justify-center text-center">
          <h3 className="font-semibold">Custom shape</h3>
          <p className="text-muted-foreground text-sm">Hover me</p>
        </div>
        <Pointer>
          <svg width="24" height="24" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" className="fill-purple-500" />
            <circle cx="12" cy="12" r="5" className="fill-white" />
          </svg>
        </Pointer>
      </div>
      <div className="border-border rounded-lg border p-4">
        <div className="relative flex h-36 flex-col items-center justify-center text-center">
          <h3 className="font-semibold">Emoji pointer</h3>
          <p className="text-muted-foreground text-sm">Hover me</p>
        </div>
        <Pointer>
          <div className="text-2xl">👆</div>
        </Pointer>
      </div>
    </div>
  )
}
