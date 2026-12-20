### When to use

The `Panel` component provides a positioned container for custom UI elements on React Flow canvases. It includes modern card styling with backdrop blur and flexible positioning options.

### Features

- Flexible positioning (top-left, top-right, bottom-left, bottom-right, top-center, bottom-center)
- Rounded pill design with backdrop blur
- Theme-aware card background
- Flexbox layout for easy content alignment
- Subtle drop shadow for depth
- Full TypeScript support
- Compatible with React Flow's panel system

### Props

#### `<Panel />`

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| position | `'top-left' \| 'top-center' \| 'top-right' \| 'bottom-left' \| 'bottom-center' \| 'bottom-right'` |  | Position of the panel on the canvas. |
| className | `string` |  | Additional CSS classes to apply to the panel. |

Other props are passed to `ComponentProps<typeof Panel>`.
