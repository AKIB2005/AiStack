"use client";

import OtpVerify from "@/registry/aistack/glow/otp-verify";

export function OtpVerifyDemo() {
  return (
    <OtpVerify
      delay={3500}
      cardTitle="Hover to Animate"
      cardDescription="Animation only triggers when hovering over the card. Random digits generated each time."
      whileHover={true} // Animation only on hover
    />
  );
}

export default OtpVerifyDemo;
