### When to use

- Stacked text layers that roll vertically on hover; playback finishes even if the pointer leaves.

### Usage

```tsx
import RollText from "@/components/ui/roll-text";

<RollText text="Hello world" className="font-(family-name:--font-display) text-4xl text-foreground" />
```

Stagger by word or character:

```tsx
<RollText text="Word by word" stagger="word" staggerMs={50} className="text-4xl text-foreground" />
<RollText text="Letters" stagger="character" staggerMs={32} className="text-4xl text-foreground" />
```

`RollText` always renders a `span`. Put links and buttons on the **parent** — do not pass `href` to `RollText`.

Inside a link or card, use `groupHover` and mark the ancestor with `data-roll-group`. Add `pointer-events-none` on `RollText` so hover and focus stay on the parent (`mouseenter` does not bubble from child to parent).

```tsx
<a href="/docs" data-roll-group className="group/roll block rounded-xl p-5 ring-1 ring-foreground/10">
  <RollText
    groupHover
    text="Components"
    stagger="character"
    className="pointer-events-none text-2xl text-foreground"
  />
</a>
```


### How it works

#### Markup

Each stagger unit is a `.roll-unit` — a hidden sizer sets width and height, with two absolutely positioned panels (`.roll-panel-front` and `.roll-panel-back`) stacked inside an `overflow: hidden` mask. Units flow inline inside `.roll-text__track`.

#### Motion

Both panels show the same glyph in the same color — set it on `RollText` via `className` (e.g. `text-foreground`). Avoid `hover:text-*` on the parent link; repainting mid-roll will jitter the animation. Closed: the front panel sits at `translateY(0)`, the back panel waits below at `translateY(150% + gap)`. On open, the front slides up and out while the back rises into place.

Keyframes and easing live in the component's CSS. The root sets `--roll-duration`, `--roll-ease`, `--roll-travel`, `--roll-layer-gap`, `--roll-line-height`, and `--roll-duration-reduced`. Per-unit stagger writes `--roll-delay` and `--roll-unit-duration` inline. `font-kerning: none` keeps per-character boxes from clipping descenders.

#### Playback

A small client state machine runs `closed` → `animating` → `open`.

- Hover or focus triggers `playOpen`. If the pointer leaves mid-animation, units still finish — the open state latches.
- Re-hover while open snaps closed, then replays on the next frame.
- Re-hover while `animating` is ignored.
- `prefers-reduced-motion: reduce` skips the roll and jumps to `open`.

Completion is tracked per unit via `animationend` on each `.roll-panel-front`.

#### Group hover

With `groupHover`, listeners attach to the nearest `[data-roll-group]` or `.group/roll` ancestor (`mouseenter` and `focusin`). Prefer `data-roll-group` for reliable lookup; keep Tailwind `group/roll` when you need named group variants elsewhere.

Direct `mouseenter` / `focus` on the root still work when `groupHover` is false.

#### Stagger

Linear start delays (`index × staggerMs`) with a shared finish time — later units get a longer `--roll-unit-duration` so the wave overlaps and lands together.

#### Accessibility

`RollText` is a `span` — it can receive `mouseenter` and `focus` like any element. It is not focusable by default; standalone instances use `tabIndex={0}` so keyboard users can tab to the label and trigger the roll on focus.

The animated duplicate (`.roll-text__track` and roll units) is `aria-hidden` — decorative motion only. Screen readers read the real label from a single `sr-only` child. Do not put `role="presentation"` on the root; that would strip the label from the tree.

With `groupHover`, `tabIndex` is omitted — the wrapping link or button owns focus and activation. Pass `tabIndex={-1}` to force non-tabbable when standalone.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| text | `string` |  | Label copied into both stacked layers. |
| groupHover | `boolean` | `false` | Also open when the nearest `[data-roll-group]` or `group/roll` ancestor is hovered or focused. Pair with `pointer-events-none` on the label inside links. |
| disabled | `boolean` | `false` | Skip the roll on hover and focus — use for active nav items or other static states. |
| stagger | `"none" \| "word" \| "character"` | `"none"` | Animate the whole label at once, or one roll unit per word or character. |
| staggerMs | `number` | `32` | Linear delay step between unit start times in milliseconds. |
| durationMs | `number` | `250` | Base travel duration per unit in milliseconds. Staggered units extend so they finish together. |
| className | `string` |  | Classes on the root — typography, color, cursor. |
