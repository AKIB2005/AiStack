### When to use

The `Artifact` component provides a structured container for displaying generated content like code, documents, or other outputs with built-in header actions.

### Features

- Structured container with header and content areas
- Built-in header with title and description support
- Flexible action buttons with tooltips
- Customizable styling for all subcomponents
- Support for close buttons and action groups
- Clean, modern design with border and shadow
- Responsive layout that adapts to content
- TypeScript support with proper type definitions
- Composable architecture for maximum flexibility

### Props

#### `<Artifact />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<ArtifactHeader />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<ArtifactTitle />`

Other props are passed to `HTMLAttributes<HTMLParagraphElement>`.

#### `<ArtifactDescription />`

Other props are passed to `HTMLAttributes<HTMLParagraphElement>`.

#### `<ArtifactActions />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<ArtifactAction />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tooltip | `string` |  | Tooltip text to display on hover. |
| label | `string` |  | Screen reader label for the action button. |
| icon | `LucideIcon` |  | Lucide icon component to display in the button. |

Other props are passed to `ComponentProps<typeof Button>`.

#### `<ArtifactClose />`

Other props are passed to `ComponentProps<typeof Button>`.

#### `<ArtifactContent />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.
