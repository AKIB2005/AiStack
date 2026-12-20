### When to use

The `Node` component provides a composable, Card-based node for React Flow canvases. It includes support for connection handles, structured layouts, and consistent styling using shadcn/ui components.

### Features

- Built on shadcn/ui Card components for consistent styling
- Automatic handle placement (left for target, right for source)
- Composable sub-components (Header, Title, Description, Action, Content, Footer)
- Semantic structure for organizing node information
- Pre-styled sections with borders and backgrounds
- Responsive sizing with fixed small width
- Full TypeScript support with proper type definitions
- Compatible with React Flow's node system

### Props

#### `<Node />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| handles | `{ target: boolean; source: boolean; }` |  | Configuration for connection handles. Target renders on the left, source on the right. |
| className | `string` |  | Additional CSS classes to apply to the node. |

Other props are passed to `ComponentProps<typeof Card>`.

#### `<NodeHeader />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Additional CSS classes to apply to the header. |

Other props are passed to `ComponentProps<typeof CardHeader>`.

#### `<NodeTitle />`

Other props are passed to `ComponentProps<typeof CardTitle>`.

#### `<NodeDescription />`

Other props are passed to `ComponentProps<typeof CardDescription>`.

#### `<NodeAction />`

Other props are passed to `ComponentProps<typeof CardAction>`.

#### `<NodeContent />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Additional CSS classes to apply to the content. |

Other props are passed to `ComponentProps<typeof CardContent>`.

#### `<NodeFooter />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  | Additional CSS classes to apply to the footer. |

Other props are passed to `ComponentProps<typeof CardFooter>`.
