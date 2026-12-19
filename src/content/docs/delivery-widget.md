### When to use

- Shows delivery ETA, status and route progress on one tile.

### Usage

```tsx
import DeliveryCard from "@/components/ui/delivery-widget";

export function Example() {
  return (
    <DeliveryCard
      progress={62}
      arrivalTime="12:40"
      location="Mission District"
      timeAgo="8 min"
      simulateProgress={false}
    />
  );
}
```

### How it works

Pass `progress` (0–100), `arrivalTime`, `location`, and `timeAgo` from your order API. Progress drives the truck marker along a simple bar. Set `simulateProgress` only in demos — it cycles progress on an interval so the demo feels alive without surprising production embeds.
