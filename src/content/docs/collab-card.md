### When to use

- A bento tile showing realtime collaboration: live presence, a selection frame and teammate cursors.

### Usage

```tsx
import CollabCard from "@/components/ui/collab-card";

export function Example() {
  return (
    <div className="w-full">
      <CollabCard
        greeting="hello!"
        eyebrow="Now in multiplayer"
        intro="editing"
        conjunction="&"
        trailing=""
        liveLabel="Live · 4 editing"
        className="rounded-xl"
      />
    </div>
  );
}
```

### When to use

Feature grids and bento rows about multiplayer editing, shared canvases, co-authored docs, or live presence. One host cursor runs the frame edge; two teammate cursors sit on their pills. If your users know Figma, they'll read it instantly.

### When not to use

Solo flows—the card implies other people in the file. Tight grid cells—the greeting is sized in `cqi`, so give the tile at least half a row of height. Pages with no collaboration story—the motion promises co-editing; don't leave that hanging.

### How it works

The root is a container query (`@container`). Spacing, type, frame padding, and cursor offsets use `cqi`, so everything scales with the card width. No breakpoint ladder, no `ResizeObserver`.

Animation is CSS only. The host cursor loops the dashed frame. Collaborator cursors wobble beside their pills; a masked `conic-gradient` draws the click burst on a delay. Put a `text-*` class on the cursor wrapper and both pointer and burst pick it up through `currentColor`.

With `prefers-reduced-motion: reduce`, animations stop. Cursors and bursts stay visible at rest so the card still reads offline.

Defaults borrow Figma's `#0D99FF` frame and the usual violet/coral collaborator colors. Background glows use `color-mix(in oklch, …)` on a canvas that follows the theme: off-white in light mode, near-black in dark mode.

The avatar stack draws an illustrated person on each presence color. Pass `avatars` with image URLs to show real photos instead.

### Reskinning

```tsx
// Figma — default
<CollabCard />

// Linear — issue assignment
<CollabCard
  greeting="ENG-204"
  eyebrow="Now collaborating"
  intro="assigned to"
  liveLabel="Live · 2 editing"
  collaborators={[
    { name: "Karri", pill: "bg-[#5E6AD2]", cursor: "text-[#5E6AD2]" },
    { name: "Tuomas", pill: "bg-[#EB5688]", cursor: "text-[#EB5688]" },
  ]}
/>

// Notion — wiki co-editors
<CollabCard
  greeting="Team wiki"
  eyebrow="Live editors"
  intro="with"
  conjunction="+"
  collaborators={[
    { name: "Ivan", pill: "bg-[#2F3437]", cursor: "text-[#2F3437]" },
    { name: "Simon", pill: "bg-[#E0AE51]", pillText: "text-[#1f1f1f]", cursor: "text-[#E0AE51]" },
  ]}
/>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| greeting | `string` | `"hello!"` | Text inside the dashed frame. |
| eyebrow | `string` | `"Now in multiplayer"` | Line above the frame. |
| intro | `string` | `"editing"` | Copy before the first pill. |
| conjunction | `string` | `"&"` | Between the two pills. |
| trailing | `string` | `""` | After the second pill; omitted when empty. |
| liveLabel | `string` | `"Live · 4 editing"` | Next to the green live dot. |
| presenceColors | `string[]` | `Figma swatches` | Backdrop colors for stack avatars, left to right. |
| avatars | `string[]` |  | Image URLs for the avatar stack, left to right. Without them, each slot shows an illustrated person. |
| extraCount | `number` | `2` | Shown as +N on the avatar stack. |
| collaborators | `[Collaborator, Collaborator]` | `Dylan + Evan` | name, pill, optional pillText, and cursor per person. |
| backgroundUrl | `string` |  | Cover image, shown with the dark-theme text colors; without it, a themed canvas and dot grid. |
| className | `string` |  | On the outer wrapper (size, radius). |

### Accessibility

Cursors and bursts are `aria-hidden`. Screen readers still get the greeting, eyebrow, and names from visible text.

Reduced motion turns animations off; layout stays the same.

The frame is a dashed `border`, not a background image, so it holds up in forced-colors mode.
