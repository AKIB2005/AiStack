### When to use

Use it when two metrics share an x axis but not a unit, such as revenue in bars and conversion rate as a line.

### Usage

`barSeries` and `lineSeries` each take their own `categories`, `colors`, `valueFormatter` and axis settings. Set `enableBiaxial` to give the line series its own Y axis on the right.

```tsx
<ComboChart
  data={data}
  index="month"
  enableBiaxial
  barSeries={{ categories: ["Revenue"] }}
  lineSeries={{ categories: ["Conversion rate"], colors: ["amber"] }}
/>
```
