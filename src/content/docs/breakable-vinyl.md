### When to use

Pull a record out of its sleeve, throw it, and break it into separate draggable pieces.

Pull along the open edge of the sleeve, then flick the disc to break it.

### Accessibility

Keyboard users can pull out and break the disc with its focusable action. Under reduced motion, drag stays direct without inertial flight. Sound is off by default.

### Props

| Name | Type | Description |
| --- | --- | --- |
| alt (required) | `string` |  |
| boundsRef | `RefObject<HTMLDivElement \| null>` | Optional visible play area for the sleeve, disc and shards. |
| className | `string` | Size of the record; the sleeve is square. Defaults to the scrapbook's. |
| cover (required) | `string` |  |
| peek | `number` | Share of the disc showing out of the sleeve at rest. |
| sound | `boolean` |  |
| spinning | `boolean` | Whether the record turns: only the home's, while a song plays. |
| turn | `number` | How the record lies (deg). It turns the sleeve itself, never a parent: a rotated parent would make drags move along the wrong axes. |
