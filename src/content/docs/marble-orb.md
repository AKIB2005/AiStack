### When to use

A configurable WebGL2 orb — a lit sphere with colour marbling inside it, mixed in OkLab, on a loop with no seam.

### Features

Sphere impostor with seamless OkLab colour marbling, nested domain warp, and twenty-two tuning props. Pauses off-screen and respects reduced motion.

### Variants

Scroll the presets below — the panel shows one finished orb at a time.

#### Bloom

AiStack pink against blush white. The lightness gap is what makes the marbling visible at all.

#### Glass

Four stops and a hard rim. Iridescence rotates the hue toward the edge, the way a bubble does.

#### Ember

Lit from within rather than from the side, so it reads as a lamp instead of a ball.

#### Drop

Wobble deforms the silhouette and the halo spills past it. A liquid drop, not a sphere.

### Accessibility

#### ARIA Attributes

| Attribute | Element | Purpose |
|-----------|---------|---------|
| `aria-hidden="true"` | Shader canvas | The orb is decorative and carries no semantics |

#### Screen Reader

Nothing is announced. Where the orb stands for a state — an assistant
listening, a job running — put that state in text beside it. It should never be
the only carrier of the meaning.

#### Reduced Motion

Respects `prefers-reduced-motion`: one frame is drawn and no loop starts. The
preference is watched live, so toggling it at the OS level takes effect without
a reload.

### Props

| Name | Type | Description |
| --- | --- | --- |
| aberration | `number` | Rim dispersion. Splits the palette lookup per channel toward the edge, the way a lens fringes. |
| balance | `number` | Which colour dominates. `0.5` is even; below favours the first stop. |
| blobScale | `number` | Interior cell size. Small is busy, large is one slow swell. |
| chroma | `number` | Hue ripple through the palette. |
| className | `string` |  |
| colors | `string[]` | Two to four stops. Two read as a material, four as iridescent. |
| contrast | `number` | Lightness contrast around the midpoint. |
| duration | `number` | Seconds for one full, seamless loop. |
| flow | `number` | How far the flow field carries the field over a loop. |
| glow | `number` | A halo cast outside the silhouette. `0` is none. |
| grain | `number` | Film grain. Also hides the banding large soft gradients show. |
| inner | `number` | Internal scatter, offset away from the highlight. Fake subsurface. |
| iridescence | `number` | Fresnel-driven hue rotation — thin-film sheen. |
| lightX | `number` | Light direction, x. |
| lightY | `number` | Light direction, y. |
| paused | `boolean` | Freeze on the current frame. |
| refraction | `number` | Bends the noise lookup by the surface normal. |
| rim | `number` | Fresnel edge brightness. This is what reads as glass. |
| shading | `number` | Blends the palette toward plain diffuse shading. |
| shift | `number` | Rotates the palette. |
| size | `number \| string` | Rendered size. Numbers are pixels. |
| softness | `number` | Edge feather. `0` still resolves to about 1.5 device pixels. |
| specular | `number` | Specular highlight strength. |
| turbulence | `number` | Strength of the second, nested warp — marbling rather than blobs. |
| wobble | `number` | Silhouette deformation, so the orb is a drop rather than a ball. |

#### Tuning

| Prop | Low | High |
|------|-----|------|
| `blobScale` | many small cells, busy | one slow swell filling the sphere |
| `flow` | nearly still | the field travels a long way each loop |
| `turbulence` | smooth folds | curdled, marbled detail |
| `rim` | matte | glass |
| `specular` | soft | wet, polished |
| `inner` | lit from outside only | lit from within, like a lamp |
| `wobble` | a sphere | a liquid drop |
| `aberration` | clean edge | a lens fringe at the rim |
