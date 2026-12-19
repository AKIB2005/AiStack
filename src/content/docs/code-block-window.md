A code block in a window frame with file tabs, copy button and smooth tab transitions.

### When to use

- CodeBlock is a React code display component for shadcn/ui, animated with Motion
- Use it in documentation, installation instructions, or landing pages that show the same command for npm, pnpm, and yarn

### Usage

```tsx
import { CodeBlock } from "@/components/ui/code-block-window";
```

```tsx
<CodeBlock code="console.log('Hello, world!')" language="javascript" />
```

### Props

#### CodeBlock Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tabs` | `CodeTab[]` | - | Array of code tabs for multi-tab display |
| `code` | `string` | - | Single code string (when not using tabs) |
| `language` | `string` | `"bash"` | Language identifier for syntax highlighting |
| `className` | `string` | - | Additional CSS classes |

#### CodeTab Interface

| Property   | Type     | Description                        |
| ---------- | -------- | ---------------------------------- |
| `label`    | `string` | Tab label displayed in the tab bar |
| `code`     | `string` | Code content for this tab          |
| `language` | `string` | Optional language identifier       |

### Features

- **Single & Multi-Tab Support**: Use either a single code block or multiple tabs
- **Copy Functionality**: Built-in copy button with smooth animations
- **Direction-Aware Animations**: Smooth transitions when switching tabs
- **Dark Mode**: Automatically adapts to light and dark themes
- **Accessible**: Proper ARIA labels and keyboard navigation support
- **Responsive**: Scrollable tabs for mobile devices
