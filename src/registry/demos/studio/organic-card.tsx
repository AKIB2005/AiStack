"use client";

import {
  OrganicCard,
  OrganicCardBand,
  OrganicCardBody,
  OrganicCardDescription,
  OrganicCardEyebrow,
  OrganicCardFooter,
  OrganicCardFooterIcon,
  OrganicCardFooterLabel,
  OrganicCardImage,
  OrganicCardTitle,
} from "@/registry/aistack/studio/organic-card";

export default function OrganicCardDemo() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-0">
      <OrganicCard
        backgroundColor="#f0eee9"
        className="max-w-[617px]"
        href="/north"
      >
        <OrganicCardBody>
          <div>
            <OrganicCardImage
              alt="Card image"
              className="mb-5 h-[240px] animate-none opacity-100 sm:h-[300px]"
              src="data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22640%22%20height%3D%22400%22%20viewBox%3D%220%200%20640%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236366f1%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ec4899%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22640%22%20height%3D%22400%22%20fill%3D%22url%28%23g%29%22/%3E%3Ccircle%20cx%3D%22512%22%20cy%3D%22100%22%20r%3D%22140%22%20fill%3D%22white%22%20fill-opacity%3D%220.12%22/%3E%3C/svg%3E"
            />
            <OrganicCardEyebrow className="animate-none opacity-100">
              Product update
            </OrganicCardEyebrow>
            <OrganicCardTitle className="animate-none opacity-100">
              North
            </OrganicCardTitle>
            <OrganicCardDescription className="w-11/12 animate-none opacity-100">
              Powered by Command A, Compass, Embed, and Rerank - secure AI
              agents, search, and generative AI in one place.
            </OrganicCardDescription>
          </div>
        </OrganicCardBody>

        <OrganicCardBand />

        <OrganicCardFooter>
          <OrganicCardFooterLabel className="animate-none opacity-100">
            Read more
          </OrganicCardFooterLabel>
          <OrganicCardFooterIcon className="animate-none opacity-100" />
        </OrganicCardFooter>
      </OrganicCard>
    </div>
  );
}
