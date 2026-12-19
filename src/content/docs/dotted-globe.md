A WebGL dotted globe that spins on its own and can be dragged, with location markers.

### When to use

- Showing a global team or user base
- Infrastructure and edge network pages

### Usage

```tsx
import { Globe } from "@/components/ui/dotted-globe"
```

```tsx
<Globe />
```

### Props

| Prop        | Type          | Default | Description                                                                           |
| ----------- | ------------- | ------- | ------------------------------------------------------------------------------------- |
| `className` | `string`      | `-`     | The css classes for the component                                                     |
| `config`    | `COBEOptions` | `{}`    | The configuration options for the globe. More details [here](https://cobe.vercel.app) |
