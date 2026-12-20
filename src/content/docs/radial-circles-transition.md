### When to use

A radial SDF circle pattern transition inspired by the Codrops radial circles step.

### Features

- Persistent WebGL transition wrapper triggered by a `transitionKey`
- Replicates the “Radial Circles” stage from the Codrops shader progression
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
