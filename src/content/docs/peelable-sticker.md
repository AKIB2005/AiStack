### When to use

A physical two-sided sticker with a 3D fold, paper tearing, and optional procedural sound.

The front is supplied as children, and the back is a separate React node. Drag from an edge to peel it, then lift and drop it. Set `tearable` for paper that tears when yanked.

### Accessibility

The sticker is a button. Enter, Space, or a tap flips it without needing to drag. Sound is off by default. Supply a descriptive `label` and alternative text for meaningful images.

### Props

| Name | Type | Description |
| --- | --- | --- |
| back (required) | `ReactNode` |  |
| backClassName | `string` |  |
| boundsRef | `RefObject<HTMLElement \| null>` | Optional play area; released pieces remain reachable inside it. |
| children (required) | `ReactNode` |  |
| label (required) | `string` |  |
| onChange | `() => void; sound?: boolean; tearable?: boolean;` |  |
