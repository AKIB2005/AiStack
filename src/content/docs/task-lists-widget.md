### When to use

- Glance at open tasks by list and see what is coming up next.

### Usage

```tsx
import Reminder from "@/components/ui/task-lists-widget";

export function Example() {
  return (
    <Reminder
      title="Today"
      buckets={[
        {
          label: "Work",
          count: 2,
          className: "bg-violet-200 dark:bg-violet-500/35",
        },
        {
          label: "Personal",
          count: 1,
          className: "bg-emerald-200 dark:bg-emerald-500/35",
        },
      ]}
      nextLabel="Engineering standup in 30 min"
    />
  );
}
```

### How it works

The card is a fixed `size-52` tile. Pass `buckets` for the two summary counts (work, home, or any labels you define) and `nextLabel` for the single line people read first — usually the next meeting or errand. Styling stays in your story or app; the primitive only handles layout.
