### When to use

Use it when each option needs a short explanation, such as plans, deployment regions or notification settings.

### Usage

`Choicebox` is a radio group, so it takes `value`, `defaultValue` and `onValueChange`. Each `ChoiceboxItem` has a `value` and holds a header with `ChoiceboxItemTitle`, `ChoiceboxItemSubtitle` and `ChoiceboxItemDescription`, plus a `ChoiceboxIndicator`.

```tsx
<Choicebox defaultValue="pro">
  <ChoiceboxItem value="pro">
    <ChoiceboxItemHeader>
      <ChoiceboxItemTitle>Pro</ChoiceboxItemTitle>
      <ChoiceboxItemDescription>More runs and priority support.</ChoiceboxItemDescription>
    </ChoiceboxItemHeader>
    <ChoiceboxIndicator />
  </ChoiceboxItem>
</Choicebox>
```
