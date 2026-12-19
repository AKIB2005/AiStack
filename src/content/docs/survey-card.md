### When to use

- A survey card that reveals the result bars on hover.

### Usage

```tsx
import SurveyCard from "@/components/ui/survey-card";

export function Example() {
  return (
    <SurveyCard
      items={[
        {
          vote: 50,
          itemName: "Cursor",
        },
        {
          vote: 60,
          itemName: "VS Code",
        },
        {
          vote: 20,
          itemName: "Zed",
        },
      ]}
      surveyTitle="Your editor?"
    />
  );
}
```
