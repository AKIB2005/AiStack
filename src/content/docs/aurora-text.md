Text filled with a slowly shifting aurora gradient.

### When to use

- A key word in a hero heading
- Brand names and taglines

### Usage

```tsx
import { AuroraText } from "@/components/ui/aurora-text"
```

```tsx
<AuroraText>Aurora Text</AuroraText>
```

### Props

| Prop        | Type        | Default                                         | Description                                                   |
| ----------- | ----------- | ----------------------------------------------- | ------------------------------------------------------------- |
| `className` | `string`    | `""`                                            | The class name to be applied to the component                 |
| `children`  | `ReactNode` | `-`                                             | Children elements                                             |
| `colors`    | `string[]`  | ` ["#FF0080", "#7928CA", "#0070F3", "#38bdf8"]` | Array of colors used for the aurora effect                    |
| `speed`     | `number`    | `1`                                             | Animation speed multiplier (1 is default, 2 is twice as fast) |
