"use client";

import { ArrowRight } from "lucide-react";
import CardStack, { useCardStack } from "@/registry/aistack/anim/card-stack";
import {
  CARD_STACK_MASK_IDS,
  CardStackProfileCard,
  type CardStackProfileItem,
  CardStackProfileLiveRegion,
  CardStackProfileMasks,
} from "@/registry/aistack/anim/card-stack-profile";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const demoCards: CardStackProfileItem[] = [
  {
    id: "maya",
    image: scene(0),
    title: "Maya Chen",
    tagline: "Software Engineer",
    counts: { like: 142, comment: 23 },
    maskId: CARD_STACK_MASK_IDS[0],
  },
  {
    id: "liam",
    image: scene(1),
    title: "Liam Patel",
    tagline: "ML Engineer",
    counts: { like: 98, comment: 17 },
    maskId: CARD_STACK_MASK_IDS[1],
  },
  {
    id: "ava",
    image: scene(2),
    title: "Ava Rossi",
    tagline: "Software Engineer",
    counts: { like: 176, comment: 41 },
    maskId: CARD_STACK_MASK_IDS[2],
  },
  {
    id: "noah",
    image: scene(3),
    title: "Noah Kim",
    tagline: "Doctor",
    counts: { like: 64, comment: 12 },
    maskId: CARD_STACK_MASK_IDS[3],
  },
  {
    id: "zoe",
    image: scene(4),
    title: "Zoe Martin",
    tagline: "Pilot",
    counts: { like: 211, comment: 33 },
    maskId: CARD_STACK_MASK_IDS[0],
  },
  {
    id: "omar",
    image: scene(5),
    title: "Omar Haddad",
    tagline: "Pharmacist",
    counts: { like: 87, comment: 9 },
    maskId: CARD_STACK_MASK_IDS[1],
  },
];

function LiveRegion() {
  const { activeItem } = useCardStack<CardStackProfileItem>();
  return <CardStackProfileLiveRegion item={activeItem} />;
}

export default function CardStackDemo() {
  const items = demoCards;
  const depth = 3;
  return (
    <div className="w-full">
      <CardStack items={items} depth={depth}>
        <section
          aria-label="Interactive card stack"
          className="relative mx-auto w-full max-w-sm overflow-hidden"
        >
          <CardStackProfileMasks />

          <div className="relative flex flex-col px-6 pb-12 pt-16">
            <LiveRegion />

            <CardStack.Viewport className="h-96">
              <CardStack.List>
                {(item: CardStackProfileItem, index, layer) => (
                  <CardStackProfileCard
                    key={item.id}
                    item={item}
                    index={index}
                    layer={layer}
                    footerTrailing={
                      index === 0 ? (
                        <CardStack.Trigger
                          aria-label="Show next card"
                          className="ml-auto"
                        >
                          <ArrowRight
                            aria-hidden
                            className="size-5 shrink-0 text-muted-foreground"
                          />
                        </CardStack.Trigger>
                      ) : (
                        <ArrowRight
                          aria-hidden
                          className="ml-auto size-5 shrink-0 text-muted-foreground"
                        />
                      )
                    }
                  />
                )}
              </CardStack.List>
            </CardStack.Viewport>
          </div>
        </section>
      </CardStack>
    </div>
  );
}
