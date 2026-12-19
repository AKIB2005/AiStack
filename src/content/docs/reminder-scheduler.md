### When to use

- A small card for setting up recurring reminders with frequency and repetition.

### Usage

```tsx
import { useState } from "react";
import ReminderScheduler from "@/components/ui/reminder-scheduler";

export function Example() {
  const [isRepeating, setIsRepeating] = useState(true);
  const [repeatInterval, setRepeatInterval] = useState("Weekly");

  const toggleRepeating = () => {
    setIsRepeating((prev) => !prev);
  };

  return (
    <ReminderScheduler
      isRepeating={isRepeating}
      toggleRepeating={toggleRepeating}
      repeatInterval={repeatInterval}
      setRepeatInterval={setRepeatInterval}
      daysOfWeek={["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]}
    />
  );
}
```
