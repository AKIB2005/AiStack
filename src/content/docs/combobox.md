### When to use

Use it for selects with many options, and when people should be able to add an option that is not in the list yet.

### Usage

Give `Combobox` the full `data` list (`{ value, label }`) and a `type` used in placeholder text. Inside `ComboboxContent`, add `ComboboxInput`, `ComboboxList` and `ComboboxItem`s. Put `ComboboxCreateNew` in `ComboboxEmpty` to offer creating the typed value.

```tsx
<Combobox data={items} type="framework" value={value} onValueChange={setValue}>
  <ComboboxTrigger />
  <ComboboxContent>
    <ComboboxInput />
    <ComboboxEmpty><ComboboxCreateNew onCreateNew={add} /></ComboboxEmpty>
    <ComboboxList>{/* ComboboxItem per option */}</ComboboxList>
  </ComboboxContent>
</Combobox>
```
