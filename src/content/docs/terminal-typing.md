A terminal window that types a command and prints install steps line by line.

### Usage

```tsx showLineNumbers
import Terminal from "@/components/ui/terminal-typing"
```

```tsx showLineNumbers
<Terminal
  command="npx shadcn@latest add terminal-typing
  steps={[
    { text: "~ Project name", bold: true },
    { text: " | terminal-demo" },
    { text: " | cd terminal-demo" },
    { text: "~ Installing UI components", bold: true },
    { text: " | ✓ AiStack/terminal" },
  ]}
  pulseInterval={100}
  showLocalhost={true}
  hostBarTitle="localhost:3000"
  hostMessage="New App Created!"
/>
```

### Props

| Prop            | Type             | Default              | Description                                   |
| --------------- | ---------------- | -------------------- | --------------------------------------------- |
| `command`       | `string`         | `-`                  | The command to display and type out           |
| `steps`         | `TerminalStep[]` | `-`                  | Array of terminal output steps to display     |
| `pulseInterval` | `number`         | `100`                | Interval in milliseconds for typing animation |
| `showLocalhost` | `boolean`        | `true`               | Whether to show the localhost notification    |
| `hostBarTitle`  | `string`         | `"localhost:3000"`   | Title for the localhost notification bar      |
| `hostMessage`   | `string`         | `"New App Created!"` | Message for the localhost notification        |
