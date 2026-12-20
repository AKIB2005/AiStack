### When to use

An SVG goo filter wrapper that makes separate elements behave like one body of liquid — they fuse when they touch and stretch before they part.

### Features

- Wraps any children in a `feGaussianBlur` + `feColorMatrix` + `feComposite` filter that merges overlapping shapes while keeping the originals crisp (`operator="atop"`)
- Unique filter `id` per instance via `useId`, so multiple filters can coexist on the same page
- `strength` controls the blur radius, `contrast` sharpens the merged edge back up
- `intensity` is a single shorthand that derives both `strength` and `contrast` when you don't need to tune them separately
- `disabled` renders `children` with no filter at all — useful for a static/no-JS fallback, and for an A/B toggle while you tune values
- Exposes `useGooeyFilterId()` for consumers who want to build their own filtered markup instead of using the wrapper
- The definition `<svg>` is `aria-hidden` and visually hidden (0×0, absolute), so it never affects layout or screen readers

### Usage notes

- **Keep text and icons out of the filtered subtree.** The filter blurs everything inside it. Render the shapes in the filtered layer, and the labels or icons in an unfiltered layer stacked on top at the same coordinates.
- The filter region defaults to slightly larger than the element's box, so keep the motion inside the wrapper's bounds or the goo will clip.
- Safari and Firefox render SVG filters slightly softer/sharper than Chromium — tune `strength`/`contrast` per browser if you need pixel-perfect parity.

### Accessibility

#### ARIA Attributes

| Attribute | Element | Purpose |
|-----------|---------|---------|
| `aria-hidden="true"` | Filter definition `<svg>` | Hides the invisible filter-definition markup from assistive technology |

#### Screen Reader

- The filter only changes how `children` are painted, not their DOM structure or semantics — screen readers see exactly what you pass in.
- Because the merged shapes are decoration, mark them `aria-hidden` and put the real, focusable controls in the unfiltered layer above.

#### Reduced Motion

The filter itself is static and has nothing to disable. The motion you pair it with does: gate it on `useReducedMotion` and let `disabled` fall back to plain, unfiltered shapes.

### Props

| Name | Type | Description |
| --- | --- | --- |
| as | `ElementType` |  |
| children (required) | `ReactNode` |  |
| className | `string` |  |
| contrast | `number` |  |
| disabled | `boolean` |  |
| intensity | `number` |  |
| strength | `number` |  |
