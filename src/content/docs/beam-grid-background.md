### When to use

- A dark section background where light beams streak diagonally down a grid of faint lines, each at its own length and speed.

### Usage

Wrap your content with it and the beams run behind. Each beam's length, speed, width and brightness
come from a hash of its index, so no two are quite alike and the values match between server and
client (no hydration warnings). About a third of them move fast and bright like real meteors; the
rest drift slowly.

It runs on CSS keyframes alone, with no JavaScript at runtime and no resize listeners. The lanes are
a fixed set, clipped to whatever width fits and centered, so the grid crops evenly on both edges
instead of cutting off on one side. Reduced motion hides the beams.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` |  | Content rendered on top of the beams. |
| className | `string` |  | Classes on the root element. Set a height here, e.g. `h-screen` or `min-h-96`. |
