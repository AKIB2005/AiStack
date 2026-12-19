### When to use

- A finance tile that shows the current state of funds with a chart.

### Usage

```tsx
import FundWidget from "@/components/ui/fund-widget";

export function Example() {
  return (
    <FundWidget
      funds={[
        { value: "2.7Cr", change: 12, label: "Stocks" },
        { value: "3.5Cr", change: -8, label: "Funds" },
        { value: "1.2Cr", change: 6, label: "Deposits" },
      ]}
    />
  );
}
```
