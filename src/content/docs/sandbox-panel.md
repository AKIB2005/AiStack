### When to use

The `Sandbox` component provides a structured way to display AI-generated code alongside its execution output in chat conversations. It features a collapsible container with status indicators and tabbed navigation between code and output views. It's designed to be used with `CodeBlock` for displaying code and `StackTrace` for displaying errors.

### Features

- Collapsible container with smooth animations
- Status badges showing execution state (Pending, Running, Completed, Error)
- Tabs for Code and Output views
- Syntax-highlighted code display
- Copy button for easy code sharing
- Works with AI SDK tool state patterns

### Props

#### `<Sandbox />`

Other props are passed to `ComponentProps<typeof Collapsible>`.

#### `<SandboxHeader />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` | `undefined` | The title displayed in the header (e.g., filename). |
| state | `ToolUIPart["state"]` |  | The current execution state, used to display the appropriate status badge. |
| className | `string` |  | Additional CSS classes for the header. |

#### `<SandboxContent />`

Other props are passed to `ComponentProps<typeof CollapsibleContent>`.

#### `<SandboxTabs />`

Other props are passed to `ComponentProps<typeof Tabs>`.

#### `<SandboxTabsBar />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<SandboxTabsList />`

Other props are passed to `ComponentProps<typeof TabsList>`.

#### `<SandboxTabsTrigger />`

Other props are passed to `ComponentProps<typeof TabsTrigger>`.

#### `<SandboxTabContent />`

Other props are passed to `ComponentProps<typeof TabsContent>`.
