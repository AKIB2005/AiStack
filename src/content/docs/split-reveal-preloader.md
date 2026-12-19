### When to use

- A full-screen preloader that loads images, locks scroll, then opens from the center seam.

### Usage

`SplitReveal` is bare bones: phase timing, scroll lock, and shutter animation. Loading work and overlay UI are opt-in via composition.

Place it next to your page. Compose a loader task, the overlay, and whichever UI pieces you need.

```tsx
<section>{/* your layout */}</section>

<SplitReveal lockScroll onComplete={() => setReady(true)}>
  <SplitReveal.Images urls={imageUrls} />
  <SplitReveal.Overlay>
    <SplitReveal.Shutter side="top" />
    <SplitReveal.Shutter side="bottom" />
    <SplitReveal.Progress />
  </SplitReveal.Overlay>
</SplitReveal>
```

#### Custom async work

Use `SplitReveal.Task` for any async boot sequence — fetch calls, WASM init, or an async generator that yields progress.

```tsx
<SplitReveal onComplete={() => setReady(true)}>
  <SplitReveal.Task
    run={async ({ report, signal }) => {
      report({ loaded: 0, total: 3 });
      await warmCache(signal);
      report({ loaded: 1, total: 3 });
      await loadFonts(signal);
      report({ loaded: 2, total: 3 });
      await hydrateStore(signal);
      report({ loaded: 3, total: 3 });
    }}
  />
  <SplitReveal.Overlay>{/* shutters only, or nothing */}</SplitReveal.Overlay>
</SplitReveal>
```

Async generators work too — yield `{ loaded, total }` updates from `SplitReveal.Task`:

```tsx
<SplitReveal.Task
  generator={async function* ({ report, signal }) {
    report({ loaded: 0, total: 2 });
    yield;
    await fetchManifest(signal);
    report({ loaded: 1, total: 2 });
    yield;
    await prefetchRoutes(signal);
    report({ loaded: 2, total: 2 });
  }}
/>
```

Or drive everything externally with `progress` and `ready` — no `Task` or `Images` required.

```tsx
<SplitReveal
  ready={bootProgress >= 100}
  progress={{ loaded: bootProgress, total: 100 }}
  onComplete={() => setReady(true)}
>
  <SplitReveal.Overlay>
    <SplitReveal.Shutter side="top" />
    <SplitReveal.Shutter side="bottom" />
  </SplitReveal.Overlay>
</SplitReveal>
```

Custom center UI: pass a render function to `SplitReveal.Progress` or compose `ProgressTrack` / `ProgressCount` / `ProgressSlot` yourself inside `Overlay`.

#### Pick only what you need

Source lives in co-located modules under `split-reveal/`. Import the compound API from the entry file, or pull individual pieces for smaller bundles:

```tsx
import SplitReveal from "@/components/ui/split-reveal-preloader";

import { SplitRevealRoot } from "@/components/ui/split-reveal-root";
import { SplitRevealOverlay } from "@/components/ui/split-reveal-overlay";
import { preloadImages } from "@/components/ui/split-reveal-preload-images";
```

Skip `Images` if you use `Task` or external `ready` / `progress`. Skip `Progress*` if you only want shutters. The shadcn registry installs every module the entry re-exports — copy individual files manually if you want a minimal subset.

After loading completes, the loader waits (`holdMs`), fades the progress UI (`progressFadeMs`), then splits the shutters. Timing runs on CSS keyframes with a custom cubic-bezier. `revealDuration` defaults to `0.85`s.

### How it works

`SplitReveal.Images` preloads URLs with `Image()` plus `decode()` when available. `SplitReveal.Task` accepts a `run` promise or `generator` async iterator that reports `{ loaded, total }`.

Scroll locks while the overlay is active and releases on `done`.

Phases go `loading` → `fade-ui` → `reveal` → `done`. Shutters are plain divs animated with `@keyframes`; no Motion dependency. `useSplitReveal()` exposes phase, counts, and colors for custom overlay markup.

Restoring a tab from bfcache gets a fresh boot id so the preloader does not stick on a stale `0/0` count.
