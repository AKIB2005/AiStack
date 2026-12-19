### When to use

- A compact notification that expands smoothly to show its full contents.

### Usage

```tsx
import NotificationCard from "@/components/ui/expanding-notification-card";
import { portrait } from "@/components/ui/placeholder-images";

const RosettaLogo: React.FC = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="32" height="32" rx="6" fill="#10B981" />
    <text
      x="50%"
      y="50%"
      dominantBaseline="central"
      textAnchor="middle"
      fill="white"
      fontSize="20"
      fontWeight="600"
    >
      R
    </text>
  </svg>
);

export function Example() {
  return (
    <NotificationCard
      title="Rosetta AI"
      message="Your dataset on renewable energy efficiency has just been cited by Dr. A. Scott"
      RosettaLogo={RosettaLogo}
      userInfo={{
        name: "Dr. A. Scott",
        title: "Senior Researcher",
        avatar: portrait("Maya Chen", 0),
      }}
    />
  );
}
```
