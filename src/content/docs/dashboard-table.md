### When to use

Use it for simple data tables in dashboards and settings pages when you do not need sorting or pagination logic.

### Usage

Wrap the table in `TableRoot` for horizontal scroll, then compose `Table`, `TableHead`, `TableHeaderCell`, `TableBody`, `TableRow`, `TableCell`, `TableFoot` and `TableCaption` like plain HTML table elements.

```tsx
<TableRoot>
  <Table>
    <TableHead><TableRow><TableHeaderCell>Region</TableHeaderCell></TableRow></TableHead>
    <TableBody><TableRow><TableCell>Europe</TableCell></TableRow></TableBody>
  </Table>
</TableRoot>
```
