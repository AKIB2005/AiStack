### When to use

The `OpenIn` component provides a dropdown menu that allows users to open queries in different AI chat platforms with a single click.

### Features

- Pre-configured links to popular AI chat platforms
- Context-based query passing for cleaner API
- Customizable dropdown trigger button
- Automatic URL parameter encoding for queries
- Support for ChatGPT, Claude, T3 Chat, Scira AI, and Cursor
- Branded icons for each platform
- TypeScript support with proper type definitions
- Accessible dropdown menu with keyboard navigation
- External link indicators for clarity

### Props

#### `<OpenIn />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| query | `string` |  | The query text to be sent to all AI platforms. |

Other props are passed to `ComponentProps<typeof DropdownMenu>`.

#### `<OpenInTrigger />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` | `"Open in chat" button with chevron icon` | Custom trigger button. |

Other props are passed to `ComponentProps<typeof DropdownMenuTrigger>`.

#### `<OpenInContent />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Additional CSS classes to apply to the dropdown content. |

Other props are passed to `ComponentProps<typeof DropdownMenuContent>`.

#### `<OpenInChatGPT />`, `<OpenInClaude />`, `<OpenInT3 />`, `<OpenInScira />`, `<OpenInCursor />`

Other props are passed to `ComponentProps<typeof DropdownMenuItem>`.

#### `<OpenInItem />`, `<OpenInLabel />`, `<OpenInSeparator />`

Additional composable components for custom dropdown menu items, labels, and separators that follow the same props pattern as their underlying radix-ui counterparts.
