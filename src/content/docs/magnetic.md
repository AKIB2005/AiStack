### When to use

- Primary buttons, social icons and nav links that should feel alive

### Usage

```tsx
import { Magnetic } from "@/components/ui/magnetic";

<Magnetic intensity={0.2} range={200}>
  <button>Submit</button>
</Magnetic>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| intensity | `number` | `0.6` | How far the element follows |
| range | `number` | `100` | Pointer distance in px that activates it |
| actionArea | `'self' \| 'parent' \| 'global'` | `'self'` | Where the pointer is tracked |
| springOptions | `SpringOptions` |  | Return spring |
