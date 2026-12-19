"use client";

import MenuAnimation from "@/registry/aistack/anim/menu-animation";

export default function MenuAnimationDemo() {
  return (
    <MenuAnimation
      menuItems={[
        "Home",
        "Features",
        "Company",
        "FAQs",
        "Terms of Use",
        "Get In Touch",
      ]}
    />
  );
}
