Digits that roll to each new value like an odometer, with formatting options.

### When to use

- Rolling Number is a React component for shadcn/ui animated with a Motion spring
- Use it for dashboard metrics, counters, prices, or live stats that change over time

### Usage

```tsx
function BasicExample() {
  const [value, setValue] = useState(1000);

  return (
    <div>
      <RollingNumber value={value} />
      <Button
        size="sm"
        variant="ghost"
        className="border border-primary/10 rounded-full "
        onClick={() => setValue(value + 1000)}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
```
