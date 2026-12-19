"use client";

import { TextShimmerLoader } from "@/registry/aistack/chat/chat-loader";
import { Steps, StepsContent, StepsItem, StepsTrigger } from "@/registry/aistack/chat/agent-steps";

export default function AgentStepsDemo() {
  return (
    <div className="w-full max-w-md space-y-4">
      <Steps defaultOpen>
        <StepsTrigger>
          <TextShimmerLoader text="Collecting the files you mentioned" size="md" />
        </StepsTrigger>
        <StepsContent>
          <StepsItem>Planning next actions…</StepsItem>
          <StepsItem>Searching repository files…</StepsItem>
          <StepsItem>Reading src/app/layout.tsx and 4 more…</StepsItem>
          <StepsItem>Ready to respond</StepsItem>
        </StepsContent>
      </Steps>
      <Steps defaultOpen={false}>
        <StepsTrigger>Checked the test suite</StepsTrigger>
        <StepsContent>
          <StepsItem>Ran 128 tests in 6.2s</StepsItem>
          <StepsItem>All passing</StepsItem>
        </StepsContent>
      </Steps>
    </div>
  );
}
