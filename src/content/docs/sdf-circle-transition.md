### When to use

A clean SDF circle reveal based on the first Codrops shader step.

### Features

- Persistent WebGL transition wrapper triggered by a `transitionKey`
- Replicates the “SDF Circle” stage from the Codrops shader progression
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
