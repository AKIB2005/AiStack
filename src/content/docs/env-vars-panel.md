### When to use

The `EnvironmentVariables` component displays environment variables with value masking, visibility toggle, and copy functionality.

### Features

- Value masking by default
- Toggle visibility switch
- Copy individual values
- Export format support (`export KEY="value"`)
- Required badge indicator

### Props

#### `<EnvironmentVariables />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| showValues | `boolean` |  | Controlled visibility state. |
| defaultShowValues | `boolean` | `false` | Default visibility state. |
| onShowValuesChange | `(show: boolean) => void` |  | Callback when visibility changes. |

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<EnvironmentVariablesHeader />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<EnvironmentVariablesTitle />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` | `"Environment Variables"` | Custom title text. |

Other props are passed to `HTMLAttributes<HTMLHeadingElement>`.

#### `<EnvironmentVariablesToggle />`

Other props are passed to `ComponentProps<typeof Switch>`.

#### `<EnvironmentVariablesContent />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<EnvironmentVariable />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name | `string` |  | Variable name. |
| value | `string` |  | Variable value. |

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<EnvironmentVariableGroup />`

Other props are passed to `HTMLAttributes<HTMLDivElement>`.

#### `<EnvironmentVariableName />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` |  | Custom name content. Defaults to the name from context. |

Other props are passed to `HTMLAttributes<HTMLSpanElement>`.

#### `<EnvironmentVariableValue />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` |  | Custom value content. Defaults to the masked/unmasked value from context. |

Other props are passed to `HTMLAttributes<HTMLSpanElement>`.

#### `<EnvironmentVariableCopyButton />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| copyFormat | `"name" \| "value" \| "export"` | `"value"` | Format to copy. |
| onCopy | `() => void` |  | Callback after successful copy. |
| onError | `(error: Error) => void` |  | Callback if copying fails. |
| timeout | `number` | `2000` | Duration to show copied state (ms). |

Other props are passed to `ComponentProps<typeof Button>`.

#### `<EnvironmentVariableRequired />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` | `"Required"` | Custom badge text. |

Other props are passed to `ComponentProps<typeof Badge>`.
