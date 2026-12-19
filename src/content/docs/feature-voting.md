A list of feature requests with up-votes and optional sorting by votes.

### When to use

- Feature Voting is a compound React component for shadcn/ui
- Use it for public roadmaps, feedback boards, or changelog pages where users rank what to build next

### Usage

#### Basic list

```tsx
import { FeatureVoting } from "@/components/ui/feature-voting";

export default function Example() {
  return (
    <FeatureVoting.Root>
      <FeatureVoting.Item value="dark-mode">
        <FeatureVoting.Title>Dark mode</FeatureVoting.Title>
        <FeatureVoting.Description>
          System-aware dark theme
        </FeatureVoting.Description>
        <FeatureVoting.Count />
        <FeatureVoting.Trigger>Vote</FeatureVoting.Trigger>
      </FeatureVoting.Item>
      <FeatureVoting.Item value="keyboard-shortcuts">
        <FeatureVoting.Title>Keyboard shortcuts</FeatureVoting.Title>
        <FeatureVoting.Description>
          Customizable hotkeys
        </FeatureVoting.Description>
        <FeatureVoting.Count />
        <FeatureVoting.Trigger>Vote</FeatureVoting.Trigger>
      </FeatureVoting.Item>
    </FeatureVoting.Root>
  );
}
```

```tsx
import { useState } from "react";
import { FeatureVoting } from "@/components/ui/feature-voting";

export default function Example() {
  const [votes, setVotes] = useState({
    "dark-mode": 10,
    "keyboard-shortcuts": 5,
  });
  const [voted, setVoted] = useState(new Set<string>());

  return (
    <FeatureVoting.Root
      value={votes}
      onValueChange={setVotes}
      votedFeatures={voted}
      onVotedFeaturesChange={setVoted}
    >
      <FeatureVoting.Item value="dark-mode">
        <FeatureVoting.Title>Dark mode</FeatureVoting.Title>
        <FeatureVoting.Count />
        <FeatureVoting.Trigger>Vote</FeatureVoting.Trigger>
      </FeatureVoting.Item>
      <FeatureVoting.Item value="keyboard-shortcuts">
        <FeatureVoting.Title>Keyboard shortcuts</FeatureVoting.Title>
        <FeatureVoting.Count />
        <FeatureVoting.Trigger>Vote</FeatureVoting.Trigger>
      </FeatureVoting.Item>
    </FeatureVoting.Root>
  );
}
```

### Features

- Vote and unvote per feature via Trigger; one vote per user per feature (tracked by `votedFeatures`)
- Controlled or uncontrolled: `value` / `defaultValue` and `onValueChange` for vote counts; `votedFeatures` / `defaultVotedFeatures` and `onVotedFeaturesChange` for which features the user voted for
- Optional sorting: `FeatureVoting.Group` with `sortBy="votes-asc"` or `sortBy="votes-desc"`
- Compound API: Root, Group, Item, Trigger, Count, Title, Description
- `useFeatureVoting()` hook for external access to vote state and actions
