### When to use

- A pricing section that shows plans side by side with a monthly or yearly switch.

### Usage

```tsx
import Pricing from "@/components/ui/pricing-plans";

export function Example() {
  return (
    <Pricing
      plans={[
        { name: "Free", monthlyPrice: "$0.00", yearlyPrice: "$0.00" },
        {
          name: "Starter",
          monthlyPrice: "$9.99",
          yearlyPrice: "$99.99",
          popular: true,
        },
        { name: "Pro", monthlyPrice: "$19.99", yearlyPrice: "$199.99" },
      ]}
      width="md"
      outerRadius="rounded"
      padding="medium"
    />
  );
}
```
