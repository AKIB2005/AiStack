A terminal that types commands and plays back their output, with tabbed scenarios.

### When to use

- Terminal Animation is a set of composable React primitives for shadcn/ui with controlled or uncontrolled state
- Use it for CLI documentation, developer tool landing pages, or install guides

### Usage

```tsx
import {
  TerminalAnimationRoot,
  TerminalAnimationContainer,
  TerminalAnimationWindow,
  TerminalAnimationContent,
  TerminalAnimationCommandBar,
  TerminalAnimationOutput,
  TerminalAnimationTabList,
  TerminalAnimationTabTrigger,
  type TabContent,
} from "@/components/ui/terminal-animation";

const tabs: TabContent[] = [
  {
    label: "dev",
    command: "npm run dev",
    lines: [
      { text: "  ▲ Next.js 16.1.6", delay: 300 },
      {
        text: "  - Local: http://localhost:3000",
        delay: 200,
        color: "text-cyan-400",
      },
    ],
  },
];
```

```tsx
<TerminalAnimationRoot tabs={tabs} defaultActiveTab={0}>
  <TerminalAnimationContainer>
    <TerminalAnimationWindow>
      <TerminalAnimationContent>
        <TerminalAnimationCommandBar className="font-mono text-sm" />
        <TerminalAnimationOutput className="mt-2 space-y-1" />
      </TerminalAnimationContent>

      <TerminalAnimationTabList className="flex gap-2 p-4">
        {tabs.map((tab, index) => (
          <TerminalAnimationTabTrigger key={tab.label} index={index}>
            {tab.label}
          </TerminalAnimationTabTrigger>
        ))}
      </TerminalAnimationTabList>
    </TerminalAnimationWindow>
  </TerminalAnimationContainer>
</TerminalAnimationRoot>
```

### Props

#### Data Types

#### `TerminalLine`

| Property | Type     | Description                               |
| -------- | -------- | ----------------------------------------- |
| `text`   | `string` | Text content for an output line           |
| `color`  | `string` | Optional utility class for line color     |
| `delay`  | `number` | Delay (ms) before revealing the next line |

#### `TabContent`

| Property  | Type             | Description                                |
| --------- | ---------------- | ------------------------------------------ |
| `label`   | `string`         | Tab label                                  |
| `command` | `string`         | Command text to animate in the prompt      |
| `lines`   | `TerminalLine[]` | Output lines revealed after command typing |

#### `TerminalAnimationRoot`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tabs` | `TabContent[]` | - | Data source for command tabs and output |
| `defaultActiveTab` | `number` | `0` | Initial tab index (uncontrolled mode) |
| `activeTab` | `number` | - | Controlled active tab index |
| `onActiveTabChange` | `(index: number) => void` | - | Called when tab changes |
| `backgroundImage` | `string` | - | Optional full-bleed background image URL |
| `alwaysDark` | `boolean` | `false` | Forces dark terminal theme regardless of page theme |

#### `TerminalAnimationWindow`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `backgroundColor` | `string` | - | Inline background color override |
| `minHeight` | `string` | `"28rem"` | Minimum height of the terminal area |
| `animateOnVisible` | `boolean` | `true` | Plays slide-up transition when entering viewport |

#### `TerminalAnimationCommandBar`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cursor` | `ReactNode` | block cursor | Custom cursor while command is typing |

#### `TerminalAnimationOutput`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `renderLine` | `(line, index, visible) => ReactNode` | - | Custom renderer for each output line |

#### `TerminalAnimationTabTrigger`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | - | Target tab index |
| `asChild` | `boolean` | `false` | Renders via `Slot` to merge props into a custom child |
