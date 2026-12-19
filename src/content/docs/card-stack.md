### When to use

- A click-through card stack that loops, shuffling the top card to the back in one motion.

### Usage

`CardStack` is bare bones: rotation state, layered motion, and advance controls. You bring the card markup and styling.

Pass `items` with stable `id`s, set `depth` (1–3 visible cards), and render each card in `CardStack.List`. Extend the item type with whatever fields your UI needs.

```tsx
import CardStack, { type CardStackItem } from "@/components/ui/card-stack";

type Person = CardStackItem & { name: string; role: string };

const items: Person[] = [
  { id: "hari", name: "Hari", role: "Engineer" },
  // …
];

<CardStack items={items} depth={3}>
  <section className="relative mx-auto w-full max-w-sm">
    <CardStack.Viewport className="min-h-96">
      <CardStack.List>
        {(item, index, layer) => (
          <CardStack.Card key={item.id} layer={layer} stackIndex={index} className="aspect-[3/4] w-72 rounded-4xl [corner-shape:squircle] bg-card p-6 shadow-sm">
            <p className="text-[15px] font-medium">{item.name}</p>
            <p className="text-[13px] text-muted-foreground">{item.role}</p>
            {index === 0 ? (
              <CardStack.Trigger aria-label="Show next card">Next</CardStack.Trigger>
            ) : null}
          </CardStack.Card>
        )}
      </CardStack.List>
    </CardStack.Viewport>
  </section>
</CardStack>
```

`CardStack.Trigger` defaults to a real `<button>`. Wrap an icon or label and place it where you want. Only put it on the front card (`index === 0`) so back cards stay inert.

For click-anywhere advance, pass `full` and render the trigger as a sibling after `CardStack.Viewport` inside a `relative` container:

```tsx
<section className="relative ...">
  <CardStack.Viewport>...</CardStack.Viewport>
  <CardStack.Trigger full aria-label="Show next card" />
</section>
```

Hook `onItemsChange` on the root if you want the rotated array. `useCardStack()` exposes `activeItem`, `advance`, and layer presets.

The preview above composes a profile card demo on top of the stack (masked photos, header, metrics). That layout lives in the demo source — copy and adapt it, or build your own card shell inside `CardStack.Card`.

### How it works

The root holds the full `items` array but only renders the first `depth` entries. On advance, the front item moves to the back. Same cards, infinite loop, no full remount.

`CardStack.List` uses `AnimatePresence` with `mode="sync"`. Click and the front card exits while the cards behind move up into the next layer at the same time. One shuffle, not exit-then-enter.

Stacking order comes from Motion `zIndex`, not Tailwind `z-*`: front at 20, middle at 5, back at 0. On exit the front card jumps to 30 so it slides out over the stack rising underneath.

Only one shuffle runs at a time. Extra clicks during the animation are dropped.

The back slot peeks in from a smaller offset when a card first becomes visible. Cards moving up from the middle use `initial={false}` so they tween from where they already are instead of popping in again.

With `prefers-reduced-motion`, rotation is instant and durations go to zero.
