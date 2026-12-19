"use client";

import { ChevronUp } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/aistack/motion/accordion";

const ITEMS = [
  {
    value: "plans",
    title: "Which plan is right for me?",
    body: "Start on Free while you prototype. Move to Pro when you need more seats, private projects and priority support.",
  },
  {
    value: "billing",
    title: "How does billing work?",
    body: "You are billed monthly per active seat. Seats added mid-cycle are prorated, and unused seats roll off at renewal.",
  },
  {
    value: "export",
    title: "Can I export my data?",
    body: "Yes. Download every project as JSON or CSV from Settings at any time, including after you cancel.",
  },
];

export default function AccordionDemo() {
  return (
    <div className="w-full max-w-md">
      <Accordion
        className="flex w-full flex-col divide-y divide-border"
        transition={{ duration: 0.2, ease: "easeInOut" }}
      >
        {ITEMS.map((item) => (
          <AccordionItem key={item.value} value={item.value} className="py-3">
            <AccordionTrigger className="w-full text-left text-sm font-medium text-foreground">
              <div className="flex items-center justify-between">
                <span>{item.title}</span>
                <ChevronUp className="h-4 w-4 transition-transform duration-200 group-data-expanded:-rotate-180" />
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <p className="pt-2 text-sm text-muted-foreground">{item.body}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
