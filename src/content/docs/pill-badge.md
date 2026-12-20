### When to use

Use it for compact metadata: a person, a status, a change in a number or a count with an icon.

### Usage

`Pill` is the container. Put one of `PillAvatar`, `PillAvatarGroup`, `PillStatus`, `PillIndicator` (`variant` and `pulse`), `PillDelta` (`delta`) or `PillIcon` (`icon`) inside it, followed by text.

```tsx
<Pill>
  <PillIndicator pulse variant="success" />
  Live
</Pill>
```
