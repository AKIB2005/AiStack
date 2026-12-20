### When to use

The `JSXPreview` component renders JSX strings dynamically, supporting streaming scenarios where JSX may be incomplete. It automatically closes unclosed tags during streaming, making it ideal for displaying AI-generated UI components in real-time.

### Features

- Renders JSX strings dynamically using `react-jsx-parser`
- Streaming support with automatic tag completion
- Custom component injection for rendering your own components
- Error handling with customizable error display
- Context-based architecture for flexible composition

### Props

#### `<JSXPreview />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| jsx | `string` |  | The JSX string to render. |
| isStreaming | `boolean` | `false` | When true, automatically completes unclosed tags. |
| components | `Record<string, React.ComponentType>` |  | Custom components available within the rendered JSX. |
| bindings | `Record<string, unknown>` |  | Variables and functions available within the JSX scope. |
| onError | `(error: Error) => void` |  | Callback fired when a parsing or rendering error occurs. |

Other props are passed to `ComponentProps<'div'>`.

#### `<JSXPreviewContent />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| renderError | `JsxParserProps['renderError']` |  | Custom error renderer passed to react-jsx-parser. |

Other props are passed to `ComponentProps<'div'>`.

#### `<JSXPreviewError />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode \| ((error: Error) => ReactNode)` |  | Custom error content or render function receiving the error. |

Other props are passed to `ComponentProps<'div'>`.
