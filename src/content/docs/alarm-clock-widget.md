### When to use

- Toggle one or two alarms on a compact card, built for a morning glance.

### Usage

```tsx
import AlarmClock from "@/components/ui/alarm-clock-widget";

export function Example() {
  return (
    <AlarmClock
      alarms={[
        { id: "weekday", time: "6:45 AM", schedule: "Weekdays" },
        { id: "gym", time: "7:15 AM", schedule: "Mon, Wed, Fri" },
      ]}
      defaultEnabledIds={["weekday"]}
    />
  );
}
```

### How it works

Each entry in `alarms` needs `time`, `schedule`, and a stable `id` for toggle state. `defaultEnabledIds` sets which alarms start on. The list is capped at two rows so the tile stays readable; add more alarms in your app screen, not on the widget.
