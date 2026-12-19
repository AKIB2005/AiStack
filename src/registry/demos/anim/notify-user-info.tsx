"use client";

import NotifyUserInfo from "@/registry/aistack/anim/notify-user-info";

export default function NotifyUserInfoDemo() {
  return (
    <NotifyUserInfo
      aiName="Rostra AI"
      userName="Sandra"
      paperTopic="neural conditions"
      doctorName="DoctorLLM"
      earnings="$0.25c"
      weekTotal="$400"
    />
  );
}
