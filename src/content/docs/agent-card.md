### When to use

The `Agent` component displays an interface for showing AI agent configuration details. It's designed to represent a configured agent from the AI SDK, showing the agent's model, system instructions, available tools (with expandable input schemas), and output schema.

### Features

- Model badge in header
- Instructions rendered as markdown
- Tools displayed as accordion items with expandable input schemas
- Output schema display with syntax highlighting
- Composable structure for flexible layouts
- Works with AI SDK `Tool` type

### Props

#### `<Agent />`

Other props are passed to `ComponentProps<"div">`.

#### `<AgentHeader />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name | `string` |  | The name of the agent. |
| model | `string` |  | The model identifier (e.g. "anthropic/claude-sonnet-4-5"). |

Other props are passed to `ComponentProps<"div">`.

#### `<AgentContent />`

Other props are passed to `ComponentProps<"div">`.

#### `<AgentInstructions />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | The instruction text. |

Other props are passed to `ComponentProps<"div">`.

#### `<AgentTools />`

Other props are passed to `ComponentProps<typeof Accordion>`.

#### `<AgentTool />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tool | `Tool` |  | The tool object from the AI SDK containing description and inputSchema. |
| value | `string` |  | Unique identifier for the accordion item. |

Other props are passed to `ComponentProps<typeof AccordionItem>`.

#### `<AgentOutput />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| schema | `string` |  | The output schema as a string (displayed with syntax highlighting). |

Other props are passed to `ComponentProps<"div">`.
