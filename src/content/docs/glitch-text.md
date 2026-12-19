### When to use

- An RGB-split glitch where two colored ghosts jitter while the label stays sharp on top.

### Usage

```tsx
import GlitchText from "@/components/ui/glitch-text";

<GlitchText className="font-(family-name:--font-mono) text-8xl font-bold tracking-tight">
  404
</GlitchText>
```

`GlitchText` is text only. Drop it on your own background — a gradient, a starfield, a solid block. Size it for display type; the offset is em-relative, but the effect is hard to read at body scale.

Set the readable color with `baseColor` (or `--glitch-color-base`). Ghost colors use `colorA` / `colorB`. Font, weight, and casing live on `className`.

```tsx
<HyperspaceScatter className="min-h-[480px]">
  <GlitchText
    baseColor="#ffffff"
    className="font-(family-name:--font-mono) text-8xl font-bold tracking-tight"
  >
    404
  </GlitchText>
</HyperspaceScatter>
```

Tune the burst with props — each one writes a matching `--glitch-*` variable on the root:

```tsx
<GlitchText
  baseColor="#ffffff"
  intensity={8}
  duration={3}
  colorA="#ff00ff"
  colorB="#00ffff"
  className="text-6xl font-black"
>
  signal lost
</GlitchText>
```

Prefer CSS-only? Same variables on `.glitch-text`, or Tailwind arbitrary properties like `[--glitch-intensity:8]`. Pass `style` last if you need to override a prop.

`GlitchText` always renders a `span`. Wrap it in a heading or link when you need that semantics — do not expect `as` on the component.

### How it works

#### Markup

The root is an inline grid (`.glitch-text`) with three stacked layers in the same cell: `.glitch-text__ghost-a`, `.glitch-text__ghost-b`, and `.glitch-text__base`. Each layer repeats the same string; the ghosts are `aria-hidden`.

#### Motion

Ghosts animate `transform` and `opacity` only — no layout thrash, no JS loop. The base layer sits on top at full opacity. Keyframes live in the component's CSS.

Bursts run on a cycle (`--glitch-duration`, default `2.5s`). Most of the time the ghosts sit still; for a few frames they snap sideways. Horizontal travel is `--glitch-intensity` × `--glitch-step` (default `5` × `0.01em`), with a smaller vertical offset derived from that. Bump `intensity` for a harsher glitch, or `step` if you want a different em scale.

Ghost colors default to magenta and cyan with `mix-blend-mode: screen`. Change `blendMode` to `normal` on dark backgrounds if screen washes out.

#### Reduced motion

At `prefers-reduced-motion: reduce`, the ghosts stop animating and fade to `0.35` opacity — the label stays readable.

#### Accessibility

Screen readers get the string once from `.glitch-text__base`. The two ghost copies are decorative and hidden from the tree.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | Label copied into all three layers. |
| className | `string` |  | Typography on the root — font, size, weight, tracking, casing. |
| intensity | `number` | `5` | Unitless multiplier on `--glitch-step` for horizontal offset. |
| step | `string` | `"0.01em"` | Base offset unit. Em-relative so the glitch scales with font size. |
| duration | `number \| string` | `2.5` | Length of one glitch cycle. Numbers count as seconds (`3` → `3s`). |
| baseColor | `string` | `"#ffffff"` | Top layer — the text you actually read. |
| colorA | `string` | `"#ff00ff"` | First ghost layer. |
| colorB | `string` | `"#00ffff"` | Second ghost layer. |
| blendMode | `"screen" \| "normal"` | `"screen"` | Blend mode on both ghosts. |
| style | `React.CSSProperties` |  | Merged after glitch props — override any `--glitch-*` variable. |

Defaults for `--glitch-intensity`, `--glitch-step`, `--glitch-duration`, and the color variables also live on `.glitch-text` in the component's CSS if you skip the props entirely.
