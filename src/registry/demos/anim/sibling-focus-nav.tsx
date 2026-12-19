"use client";

import { ArrowRight } from "@phosphor-icons/react";
import SiblingFocusNav from "@/registry/aistack/anim/sibling-focus-nav";
import { cn } from "@/lib/utils";

const FOOTER_LINKS = [
  "Docs",
  "Changelog",
  "GitHub",
  "Terms",
  "Privacy",
] as const;

const footerLinkClassName = cn(
  "gap-1.5 text-sm font-medium text-white/92",
  "focus-visible:ring-white/70 focus-visible:ring-offset-0 lg:min-h-0",
);

function FooterGradientFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex w-full min-w-[min(100%,36rem)] items-end bg-[linear-gradient(180deg,oklch(0.11_0.038_258),oklch(0.52_0.16_264))] px-8 py-12 sm:px-10"
      style={{ minHeight: "min(42vh, 20rem)" }}
    >
      <div className="w-full max-w-3xl">{children}</div>
    </div>
  );
}

export default function SiblingFocusNavDemo() {
  return (
    <FooterGradientFrame>
      <SiblingFocusNav aria-label="Footer links" className="flex-wrap gap-y-5">
        {FOOTER_LINKS.map((label) => (
          <SiblingFocusNav.Link
            key={label}
            href="#"
            className={footerLinkClassName}
          >
            <ArrowRight
              aria-hidden
              weight="light"
              className="relative top-px size-[1em] shrink-0 text-white/55"
            />
            <span className="leading-none">{label}</span>
          </SiblingFocusNav.Link>
        ))}
      </SiblingFocusNav>
    </FooterGradientFrame>
  );
}
