A pill that morphs between compact, medium, large and tall states to show live activity.

### When to use

- DynamicIsland is a set of composable React primitives for shadcn/ui built with Motion
- Use it for notifications, media controls, timers, or status updates that expand and collapse in place

### Usage

```tsx
import {
  DynamicIsland,
  DynamicIslandProvider,
  DynamicContainer,
  DynamicDiv,
  DynamicDescription,
  DynamicTitle,
  useDynamicIslandSize,
} from "@/components/ui/dynamic-island";
```

```tsx
const STATES = ["compact", "large", "tall", "long", "medium"] as const;

function DynamicIslandContent() {
  const { state, setSize } = useDynamicIslandSize();

  const cycleState = () => {
    const currentIndex = STATES.indexOf(state.size as (typeof STATES)[number]);
    const nextIndex = (currentIndex + 1) % STATES.length;
    setSize(STATES[nextIndex]);
  };

  const renderState = () => {
    switch (state.size) {
      case "compact":
        return (
          <DynamicContainer className="flex h-full w-full items-center justify-between px-4 text-white">
            <DynamicDescription className="text-sm opacity-80">
              Now playing
            </DynamicDescription>
            <DynamicTitle className="text-sm font-semibold">
              AiStack FM
            </DynamicTitle>
          </DynamicContainer>
        );
      case "large":
        return (
          <DynamicContainer className="flex h-full w-full items-center justify-center">
            <DynamicTitle className="text-2xl font-black text-white">
              Syncing...
            </DynamicTitle>
          </DynamicContainer>
        );
      case "tall":
        return (
          <DynamicContainer className="flex h-full w-full flex-col items-start gap-2 p-5 text-white">
            <DynamicTitle className="text-xl font-bold">
              New message
            </DynamicTitle>
            <DynamicDescription className="text-sm text-neutral-300">
              Your team invited you to review the latest release.
            </DynamicDescription>
          </DynamicContainer>
        );
      default:
        return (
          <DynamicContainer className="flex h-full w-full items-center justify-center">
            <DynamicDiv className="text-sm text-white/90">
              Tap to cycle states
            </DynamicDiv>
          </DynamicContainer>
        );
    }
  };

  return (
    <>
      <button onClick={cycleState}>Cycle</button>
      <DynamicIsland id="example-island">{renderState()}</DynamicIsland>
    </>
  );
}

export default function Example() {
  return (
    <DynamicIslandProvider initialSize="default">
      <DynamicIslandContent />
    </DynamicIslandProvider>
  );
}
```

### Props

#### `DynamicIslandProvider`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Provider contents |
| `initialSize` | `SizePresets` | `"default"` | Initial island size |
| `initialAnimation` | `{ size: SizePresets; delay: number }[]` | `[]` | Optional initial transition queue |

#### `DynamicIsland`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Required id for the animated island element |
| `children` | `ReactNode` | — | State-specific content |
| `...props` | `HTMLMotionProps<"div">` | — | Passed to the root motion container |

#### `DynamicContainer`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | — | Additional classes for the animated wrapper |
| `children` | `ReactNode` | — | Content for current size state |

#### `DynamicTitle`, `DynamicDescription`, `DynamicDiv`

| Prop        | Type        | Default | Description      |
| ----------- | ----------- | ------- | ---------------- |
| `className` | `string`    | —       | Styling classes  |
| `children`  | `ReactNode` | —       | Animated content |

#### `useDynamicIslandSize()`

Returns:

| Key | Type | Description |
| --- | --- | --- |
| `state.size` | `SizePresets` | Current active preset |
| `state.previousSize` | `SizePresets \| undefined` | Previously rendered preset |
| `state.animationQueue` | `{ size: SizePresets; delay: number }[]` | Pending queued transitions |
| `state.isAnimating` | `boolean` | Whether a queued animation sequence is in progress |
| `setSize` | `(size: SizePresets) => void` | Immediately switch to a preset |
| `scheduleAnimation` | `(steps: { size: SizePresets; delay: number }[]) => void` | Queue timed transitions |
| `presets` | `Record<SizePresets, Preset>` | Raw preset dimensions and radii |
