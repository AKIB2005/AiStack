### When to use

- Badges like 'New • Pre-order •' around a logo or button

### Usage

```tsx
import { SpinningText } from "@/components/ui/spinning-text-circle";

<SpinningText radius={5} fontSize={1.2}>{`pre-order • pre-order • `}</SpinningText>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `string` |  | Required. Text around the circle |
| radius | `number` | `5` | Circle radius in ch |
| fontSize | `number` | `1` | Font size in rem |
| duration | `number` | `10` | Seconds per turn |
| reverse | `boolean` | `false` | Spin counter-clockwise |
| transition / variants | `Transition / Variants` |  | Custom motion |
