### When to use

Use it for picking a day close to today, such as booking slots, delivery dates or a daily agenda.

### Usage

`MiniCalendar` takes `value`, `defaultValue`, `onValueChange`, `startDate` and `days` (5 by default). `MiniCalendarDays` renders a function for each date, and `MiniCalendarNavigation` moves by one page of days.

```tsx
<MiniCalendar value={date} onValueChange={setDate}>
  <MiniCalendarNavigation direction="prev" />
  <MiniCalendarDays>{(d) => <MiniCalendarDay date={d} key={d.toISOString()} />}</MiniCalendarDays>
  <MiniCalendarNavigation direction="next" />
</MiniCalendar>
```
