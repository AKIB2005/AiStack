/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import {
  Choicebox,
  ChoiceboxIndicator,
  ChoiceboxItem,
  ChoiceboxItemDescription,
  ChoiceboxItemHeader,
  ChoiceboxItemSubtitle,
  ChoiceboxItemTitle,
} from "@/registry/aistack/forge/choicebox";

const plans = [
  { id: "hobby", label: "Hobby", subtitle: "Free", description: "For side projects and trying things out." },
  { id: "pro", label: "Pro", subtitle: "$20/mo", description: "More runs, longer context and priority support." },
  { id: "team", label: "Team", subtitle: "$60/mo", description: "Shared workspaces, roles and audit logs." },
];

export default function ChoiceboxDemo() {
  return (
    <Choicebox defaultValue="pro" className="w-full max-w-sm">
      {plans.map((plan) => (
        <ChoiceboxItem key={plan.id} value={plan.id}>
          <ChoiceboxItemHeader>
            <ChoiceboxItemTitle>
              {plan.label}
              <ChoiceboxItemSubtitle>{plan.subtitle}</ChoiceboxItemSubtitle>
            </ChoiceboxItemTitle>
            <ChoiceboxItemDescription>{plan.description}</ChoiceboxItemDescription>
          </ChoiceboxItemHeader>
          <ChoiceboxIndicator />
        </ChoiceboxItem>
      ))}
    </Choicebox>
  );
}
