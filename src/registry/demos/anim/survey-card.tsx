"use client";

import SurveyCard from "@/registry/aistack/anim/survey-card";

export default function SurveyCardDemo() {
  return (
    <SurveyCard
      items={[
        {
          vote: 50,
          itemName: "Cursor",
        },
        {
          vote: 60,
          itemName: "VS Code",
        },
        {
          vote: 20,
          itemName: "Zed",
        },
      ]}
      surveyTitle="Your editor?"
    />
  );
}
