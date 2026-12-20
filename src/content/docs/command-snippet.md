### When to use

The `Snippet` component provides a lightweight way to display terminal commands and short code snippets with copy functionality. Built on top of InputGroup, it's designed for brief code references in text.

### Features

- Composable architecture with InputGroup
- Optional prefix text (e.g., `$` for terminal commands)
- Built-in copy button
- Compact design for chat/markdown

### Props

#### `<Snippet />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| code | `string` |  | The code content to display. |
| children | `React.ReactNode` |  | Child elements like SnippetAddon, SnippetInput, etc. |

Other props are passed to `ComponentProps<typeof InputGroup>`.

#### `<SnippetAddon />`

Other props are passed to `ComponentProps<typeof InputGroupAddon>`.

#### `<SnippetText />`

Other props are passed to `ComponentProps<typeof InputGroupText>`.

#### `<SnippetInput />`

Other props are passed to `Omit<React.ComponentProps<typeof InputGroupInput>, "readOnly" \| "value">`.

#### `<SnippetCopyButton />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| onCopy | `() => void` |  | Callback fired after a successful copy. |
| onError | `(error: Error) => void` |  | Callback fired if copying fails. |
| timeout | `number` | `2000` | How long to show the copied state (ms). |
| children | `React.ReactNode` |  | Custom button content. |

Other props are passed to `ComponentProps<typeof InputGroupButton>`.
