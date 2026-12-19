"use client";

import VpnConnection from "@/registry/aistack/anim/vpn-widget";

export default function VpnWidgetDemo() {
  return (
    <VpnConnection
      serverName="Tokyo"
      latency="48 ms"
      downloadMbps="112.3"
      defaultConnected
    />
  );
}
