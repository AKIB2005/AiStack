### When to use

The `WebPreview` component provides a flexible way to showcase the result of a generated UI component, along with its source code. It is designed for documentation and demo purposes, allowing users to interact with live examples and view the underlying implementation.

### Features

- Live preview of UI components
- Composable architecture with dedicated sub-components
- Responsive design modes (Desktop, Tablet, Mobile)
- Navigation controls with back/forward functionality
- URL input and example selector
- Full screen mode support
- Console logging with timestamps
- Context-based state management
- Consistent styling with the design system
- Easy integration into documentation pages

### Props

#### `<WebPreview />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| defaultUrl | `string` | `""` | The initial URL to load in the preview. |
| onUrlChange | `(url: string) => void` |  | Callback fired when the URL changes. |

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<WebPreviewNavigation />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<WebPreviewNavigationButton />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tooltip | `string` |  | Tooltip text to display on hover. |

Other props are passed to `ComponentProps<typeof Button>`.

#### `<WebPreviewUrl />`

Other props are passed to `ComponentProps<typeof Input>`.

#### `<WebPreviewBody />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| loading | `React.ReactNode` |  | Optional loading indicator to display over the preview. |

Other props are passed to `IframeHTMLAttributes<HTMLIFrameElement>`.

#### `<WebPreviewConsole />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| logs | `Array<{ level: "log" \| "warn" \| "error"; message: string; timestamp: Date }>` |  | Console log entries to display in the console panel. |

Other props are passed to `HTMLAttributes<HTMLDivElement>`.
