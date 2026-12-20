### When to use

Use it for labels on issues, posts or files, where people pick several values from a known list.

### Usage

`TagsTrigger` shows the chosen values as `TagsValue` badges with an `onRemove` button. `TagsContent` holds a searchable `TagsInput` and `TagsItem`s whose `onSelect` gets the item's `value`. Keep the selected list in your own state.

```tsx
<Tags>
  <TagsTrigger>{selected.map((t) => <TagsValue key={t} onRemove={() => toggle(t)}>{t}</TagsValue>)}</TagsTrigger>
  <TagsContent>
    <TagsInput placeholder="Search..." />
    <TagsList><TagsGroup>{/* TagsItem per tag */}</TagsGroup></TagsList>
  </TagsContent>
</Tags>
```
