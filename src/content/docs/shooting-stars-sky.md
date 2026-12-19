### When to use

- A sky where streaks shoot across at different lengths, speeds and angles over a twinkling starfield, in light and dark themes.

### Usage

Put your content inside it and the sky renders behind. It keeps a small pool of streaks running:
each one starts just off the top or left edge, crosses the area, fades out past the bottom-right,
then comes back with a new random length, speed, angle and position, so the sky never visibly
loops. Each streak is an SVG rect with a tail-to-head gradient and a soft radial glow at the tip.

It is not pure CSS. React owns the spawning and recycling; CSS keyframes do the motion. With
reduced motion turned on, the streaks are dropped and only the static starfield is left.

It follows the theme. Dark mode is a night sky with white streaks; light mode is a flat pale sky
with soft grey streaks. Colors are CSS variables on the root (`--ss-main`, `--ss-blue`,
`--ss-violet`, `--ss-head`, `--ss-dot`), so you can override them with a class.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `React.ReactNode` |  | Content rendered on top of the sky. |
| className | `string` |  | Classes on the root element. Set a height here, e.g. `h-screen` or `min-h-96`. |
