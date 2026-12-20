### When to use

A two-layer WebGL light that glides between marks, colors them and swells on press.

### Usage

Pass a list of marks and three hexadecimal shader stops per mark. Set `dark` to match your canvas so the upper layer tints the marks rather than painting over them.

### Accessibility

Each mark is a labelled button. Focus, click, tap and arrow keys can change the active mark. Reduced motion swaps the glow without a glide or swirl. The marks stay usable without WebGL.

### Props

| Name | Type | Description |
| --- | --- | --- |
| activeId | `string` |  |
| blend | `boolean` |  |
| className | `string` |  |
| dark | `boolean` |  |
| items (required) | `readonly ShaderTintItem[]` |  |
| label | `string` |  |
| onActiveChange | `(id: string) => void; radius?: number;` |  |
