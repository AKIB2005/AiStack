"use client";

import {
  Bell,
  Camera,
  Heart,
  Home,
  Mail,
  Music,
  Search,
  Settings,
} from "lucide-react";

import FlowerMenu from "@/registry/aistack/anim/flower-menu";

export default function FlowerMenuDemo() {
  return (
    <FlowerMenu
      menuItems={[
        { icon: Home, href: "#", label: "Home" },
        { icon: Search, href: "#", label: "Search" },
        { icon: Bell, href: "#", label: "Alerts" },
        { icon: Mail, href: "#", label: "Inbox" },
        { icon: Heart, href: "#", label: "Favorites" },
        { icon: Camera, href: "#", label: "Camera" },
        { icon: Music, href: "#", label: "Music" },
        { icon: Settings, href: "#", label: "Settings" },
      ]}
      animationDuration={220}
      togglerSize={48}
      triggerLabel="Quick actions"
    />
  );
}
