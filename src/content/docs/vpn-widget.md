### When to use

- Server, speed and connection status at a glance, with a slide-to-connect control.

### Usage

```tsx
import VpnConnection from "@/components/ui/vpn-widget";

export function Example() {
  return (
    <VpnConnection
      serverName="Tokyo"
      latency="48 ms"
      downloadMbps="112.3"
      defaultConnected
    />
  );
}
```

### How it works

`serverName`, `latency`, and `downloadMbps` are display-only. Connection state is uncontrolled (`defaultConnected`) or controlled (`connected` + `onConnectedChange`). The toggle is a real `role="switch"` button with a 44px hit area, not a hover-only chip.
