"use client";

import NotificationCard from "@/registry/aistack/anim/expanding-notification-card";
import { portrait } from "@/registry/aistack/anim/placeholder-images";

const RosettaLogo: React.FC = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="32" height="32" rx="6" fill="#10B981" />
    <text
      x="50%"
      y="50%"
      dominantBaseline="central"
      textAnchor="middle"
      fill="white"
      fontSize="20"
      fontWeight="600"
    >
      R
    </text>
  </svg>
);

export default function ExpandingNotificationCardDemo() {
  return (
    <NotificationCard
      title="Rosetta AI"
      message="Your dataset on renewable energy efficiency has just been cited by Dr. A. Scott"
      RosettaLogo={RosettaLogo}
      userInfo={{
        name: "Dr. A. Scott",
        title: "Senior Researcher",
        avatar: portrait("Maya Chen", 0),
      }}
    />
  );
}
