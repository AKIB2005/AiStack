An elapsed-time display with variants, sizes, formats and a useTimer hook.

### When to use

- Timer is a React timer component system for shadcn/ui with compound parts and a useTimer hook
- Use it for AI generation progress, recording indicators, workouts, or any interface that shows how long something has been running

### Usage

```tsx
import {
  Timer,
  TimerDisplay,
  TimerIcon,
  TimerRoot,
  useTimer,
} from "@/components/ui/timer";
```

#### Basic Timer

```tsx
<Timer loading={true} />
```

### Props

#### Timer Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` | `boolean` | `false` | Whether the timer is running/loading |
| `onTick` | `(seconds: number, milliseconds: number) => void` | - | Callback called on each timer tick |
| `resetOnLoadingChange` | `boolean` | `true` | Whether to reset timer when loading changes |
| `format` | `"SS.MS" \| "MM:SS" \| "HH:MM:SS"` | `"SS.MS"` | Time display format |
| `variant` | `"default" \| "outline" \| "ghost" \| "destructive"` | `"default"` | Timer variant |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Timer size |
| `className` | `string` | - | Additional CSS classes |

#### TimerRoot Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "ghost" \| "destructive"` | `"default"` | Timer container variant |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Timer size |
| `loading` | `boolean` | `false` | Whether the timer is running |
| `className` | `string` | - | Additional CSS classes |

#### TimerIcon Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Icon size |
| `loading` | `boolean` | `false` | Whether to show loading state |
| `icon` | `React.ComponentType<{ className?: string }>` | `Clock` | Custom icon component |
| `className` | `string` | - | Additional CSS classes |

#### TimerDisplay Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `time` | `string` | - | Time value to display |
| `label` | `string` | - | Optional label for accessibility |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Display size |
| `className` | `string` | - | Additional CSS classes |

#### useTimer Hook

The Timer component uses the `useTimer` hook internally, which you can also use directly:

```tsx
const {
  elapsedTime,
  milliseconds,
  formattedTime,
  isRunning,
  reset,
  start,
  stop,
} = useTimer({
  loading: true,
  onTick: (seconds, ms) => console.log(`${seconds}.${ms}s`),
  format: "SS.MS",
});
```

#### useTimer Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` | `boolean` | `false` | Whether the timer is running |
| `onTick` | `(seconds: number, milliseconds: number) => void` | - | Callback called on each timer tick |
| `resetOnLoadingChange` | `boolean` | `true` | Whether to reset timer when loading changes |
| `format` | `"SS.MS" \| "MM:SS" \| "HH:MM:SS"` | `"SS.MS"` | Time display format |

#### useTimer Return

| Property        | Type         | Description                            |
| --------------- | ------------ | -------------------------------------- |
| `elapsedTime`   | `number`     | Elapsed time in seconds                |
| `milliseconds`  | `number`     | Current milliseconds (0-999)           |
| `formattedTime` | `object`     | Formatted time object with display     |
| `isRunning`     | `boolean`    | Whether the timer is currently running |
| `reset`         | `() => void` | Reset the timer to 0                   |
| `start`         | `() => void` | Start the timer                        |
| `stop`          | `() => void` | Stop the timer                         |
