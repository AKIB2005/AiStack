### When to use

Use it for vertical stories, product tours or short clips shown one after another.

### Usage

Give `Reel` a `data` array of `{ id, type: "image" | "video", src, duration }`. `ReelContent` renders a function for the current item; use `ReelImage` or `ReelVideo` inside a `ReelItem`. Add `ReelProgress`, `ReelNavigation` (tap left or right) and `ReelControls` with the play, mute, previous and next buttons you want.

```tsx
<Reel data={items}>
  <ReelProgress />
  <ReelContent>{(item) => <ReelItem><ReelImage src={item.src} duration={item.duration} /></ReelItem>}</ReelContent>
  <ReelNavigation />
</Reel>
```
