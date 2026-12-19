### When to use

- Shows today's date and the next events, like a home-screen calendar widget.

### Usage

```tsx
import CalendarEvent from "@/components/ui/calendar-event-widget";

const workdayEvents = [
  {
    title: "Design critique",
    time: "10:00 – 10:45",
    variant: "violet" as const,
  },
  { title: "Lunch with Alex", time: "12:30 – 1:15", variant: "cyan" as const },
  { title: "Ship review", time: "3:00 – 4:00", variant: "emerald" as const },
  { title: "Yoga", time: "6:30 – 7:30", variant: "amber" as const },
];

export function Example() {
  return <CalendarEvent date={new Date(2026, 4, 30)} events={workdayEvents} />;
}
```

### How it works

Pass an `events` array with `title`, `time`, and optional `variant` (`violet`, `cyan`, `emerald`, `amber`, `rose`) for chip colors. `maxVisible` controls how many rows fit before a “+N more” footer. Override `date` when you are not showing “today”.

```tsx
<CalendarEvent
  events={[
    { title: "Design critique", time: "10:00 – 10:45", variant: "violet" },
    { title: "Lunch", time: "12:30 – 1:15", variant: "cyan" },
  ]}
/>
```
