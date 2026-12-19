A list of items with up-votes, live counts and optional sorting.

### When to use

- Vote Tally is a composable React component for shadcn/ui
- Use it for feature request boards, polls, roadmap feedback, or community idea lists

### Usage

#### Basic list

```tsx
import { VoteTally } from "@/components/ui/vote-tally";

export default function Example() {
  return (
    <VoteTally.Root>
      <VoteTally.Item value="dark-mode">
        <VoteTally.Title>Dark mode</VoteTally.Title>
        <VoteTally.Description>System-aware dark theme</VoteTally.Description>
        <VoteTally.Count />
        <VoteTally.Trigger>Vote</VoteTally.Trigger>
      </VoteTally.Item>
      <VoteTally.Item value="keyboard-shortcuts">
        <VoteTally.Title>Keyboard shortcuts</VoteTally.Title>
        <VoteTally.Description>Customizable hotkeys</VoteTally.Description>
        <VoteTally.Count />
        <VoteTally.Trigger>Vote</VoteTally.Trigger>
      </VoteTally.Item>
    </VoteTally.Root>
  );
}
```

```tsx
import { useState } from "react";
import { VoteTally } from "@/components/ui/vote-tally";

export default function Example() {
  const [votes, setVotes] = useState({
    "dark-mode": 10,
    "keyboard-shortcuts": 5,
  });
  const [voted, setVoted] = useState(new Set<string>());

  return (
    <VoteTally.Root
      value={votes}
      onValueChange={setVotes}
      votedItems={voted}
      onVotedItemsChange={setVoted}
    >
      <VoteTally.Item value="dark-mode">
        <VoteTally.Title>Dark mode</VoteTally.Title>
        <VoteTally.Count />
        <VoteTally.Trigger>Vote</VoteTally.Trigger>
      </VoteTally.Item>
      <VoteTally.Item value="keyboard-shortcuts">
        <VoteTally.Title>Keyboard shortcuts</VoteTally.Title>
        <VoteTally.Count />
        <VoteTally.Trigger>Vote</VoteTally.Trigger>
      </VoteTally.Item>
    </VoteTally.Root>
  );
}
```

### Features

- Vote and unvote per item via Trigger; one vote per user per item (tracked by `votedItems`)
- Controlled or uncontrolled: `value` / `defaultValue` and `onValueChange` for vote counts; `votedItems` / `defaultVotedItems` and `onVotedItemsChange` for which items the user voted for
- Optional sorting: `VoteTally.Group` with `sortBy="votes-asc"` or `sortBy="votes-desc"`
- Compound API: Root, Group, Item, Trigger, Count, Title, Description
- `useVoteTally()` hook for external access to vote state and actions
