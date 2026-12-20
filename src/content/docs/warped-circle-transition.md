### When to use

A wavy perimeter circle reveal inspired by the Codrops circle warping step.

### Features

- Persistent WebGL transition wrapper triggered by a `transitionKey`
- Replicates the “Warped Circle” stage from the Codrops shader progression
- Uses the shared AiStack SDF transition engine with reduced-motion fallback
- Accessible: semantic content stays in the DOM and `onRest` still fires

### Usage guidance

Use it for meaningful route/state transitions where this shader grammar fits the product moment.

### Props

| Name | Type | Description |
| --- | --- | --- |
| children (required) | `ReactNode` |  |
| className | `string` |  |
| duration | `number` |  |
| onRest | `() => void; transitionKey: string \| number;` |  |
