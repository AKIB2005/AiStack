/* Copyright (c) 2024-2026 Animata. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
import { AtSign, Globe, Mail, MessageCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import { portrait } from "@/registry/aistack/anim/placeholder-images";

export default function Profile({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "group/profile flex size-52 flex-col items-center justify-center rounded-4xl [corner-shape:squircle] bg-cyan-200 p-4 font-sans shadow-[0_0_0_1px_rgb(0_0_0/0.04),0_1px_1px_rgb(0_0_0/0.03),0_4px_8px_-2px_rgb(0_0_0/0.05),0_16px_32px_-12px_rgb(0_0_0/0.12)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.08),inset_0_1px_0_rgb(255_255_255/0.08),0_16px_32px_-12px_rgb(0_0_0/0.6)] dark:bg-cyan-950",
        className,
      )}
    >
      <img
        alt=""
        src={portrait("Maya Chen", 0)}
        className="size-16 rounded-full duration-300 ease-in-out hover:scale-125"
      />
      <div className="mt-3 flex flex-col items-center justify-center text-center">
        <p className="text-[15px] font-semibold leading-none text-foreground">Maya Chen</p>
        <p className="mt-1 text-[13px] leading-none text-muted-foreground">Product designer</p>
      </div>
      <div className="mt-3 flex w-full flex-row justify-evenly rounded-full bg-background/70 p-2 text-foreground dark:bg-background/25">
        <a href="#" aria-label="Profile">
          <AtSign size={16} className="transition-transform duration-300 hover:scale-110" />
        </a>
        <a href="#" aria-label="Website">
          <Globe size={16} className="transition-transform duration-300 hover:scale-110" />
        </a>
        <a href="#" aria-label="Email">
          <Mail size={16} className="transition-transform duration-300 hover:scale-110" />
        </a>
        <a href="#" aria-label="Message">
          <MessageCircle size={16} className="duration-300 hover:scale-110" />
        </a>
      </div>
    </div>
  );
}
