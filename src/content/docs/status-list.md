### When to use

Use it for roadmaps, backlogs and issue lists where items move between a few statuses and a full kanban board is too much.

### Usage

`ListProvider` sets up drag and drop and calls `onDragEnd` with the dragged item (`active.id`) and the group it landed on (`over.id`, the group's `id`). Update your data there. Each `ListGroup` has a `ListHeader` and `ListItems` holding `ListItem`s.

```tsx
<ListProvider onDragEnd={({ active, over }) => moveItem(active.id, over?.id)}>
  <ListGroup id="Planned">
    <ListHeader name="Planned" color="#6B7280" />
    <ListItems>{/* ListItem per item */}</ListItems>
  </ListGroup>
</ListProvider>
```
