An LED-style dot matrix that scrolls text or patterns, with a drawing mode.

### When to use

- LightBoard is a canvas-rendered React component for shadcn/ui
- Use it for landing page banners, status tickers, or playful interactive headers

### Usage

```tsx
// Example usage of the Dock component with animated cards and dividers

const LightBoardDemo = () => {
  return (
    <LightBoard
      size={LightBoardSize.Large}
      lightSize={4}
      gap={1}
      text="Hello World"
      font="default"
      updateInterval={100}
    />
  );
};

export default LightBoardDemo;
```
