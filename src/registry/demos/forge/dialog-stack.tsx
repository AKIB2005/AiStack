/* Copyright (c) 2023 shadcnblocks. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { Button } from "@/components/ui/button";
import {
  DialogStack,
  DialogStackBody,
  DialogStackContent,
  DialogStackDescription,
  DialogStackFooter,
  DialogStackHeader,
  DialogStackNext,
  DialogStackOverlay,
  DialogStackPrevious,
  DialogStackTitle,
  DialogStackTrigger,
} from "@/registry/aistack/forge/dialog-stack";

const steps = [
  { title: "Name your project", description: "Pick something your team will recognise in the sidebar." },
  { title: "Connect a repository", description: "We will index the default branch so agents can read the code." },
  { title: "Invite teammates", description: "Add people now or later from workspace settings." },
];

export default function DialogStackDemo() {
  return (
    <DialogStack>
      <DialogStackTrigger asChild>
        <Button variant="outline">New project</Button>
      </DialogStackTrigger>
      <DialogStackOverlay />
      <DialogStackBody>
        {steps.map((step, i) => (
          <DialogStackContent key={step.title}>
            <DialogStackHeader>
              <DialogStackTitle>
                Step {i + 1} of {steps.length}: {step.title}
              </DialogStackTitle>
              <DialogStackDescription>{step.description}</DialogStackDescription>
            </DialogStackHeader>
            <DialogStackFooter className={i === 0 ? "justify-end" : "justify-between"}>
              {i > 0 && (
                <DialogStackPrevious asChild>
                  <Button variant="outline">Back</Button>
                </DialogStackPrevious>
              )}
              {i < steps.length - 1 && (
                <DialogStackNext asChild>
                  <Button>Continue</Button>
                </DialogStackNext>
              )}
            </DialogStackFooter>
          </DialogStackContent>
        ))}
      </DialogStackBody>
    </DialogStack>
  );
}
