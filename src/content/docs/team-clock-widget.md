### When to use

- An animated clock showing several time zones for remote teams.

### Usage

```tsx
import TeamClock from "@/components/ui/team-clock-widget";
import { portrait } from "@/components/ui/placeholder-images";

const testTeamClockProps = {
  users: [
    {
      name: "User 1",
      city: "New York",
      country: "USA",
      timeDifference: "-5",
      pfp: portrait("Maya Chen", 0),
    },
    {
      name: "User 2",
      city: "London",
      country: "UK",
      timeDifference: "+5",
      pfp: portrait("Liam Patel", 1),
    },
  ],
  clockSize: 250,
  animationDuration: 0.3,
  accentColor: "#34D399",
  backgroundColor: "#ECFDF5",
  textColor: "#065F46",
  borderColor: "#D1FAE5",
  hoverBackgroundColor: "#D1FAE5",
  showSeconds: true,
  use24HourFormat: false,
};

export function Example() {
  return <TeamClock {...testTeamClockProps} />;
}
```
