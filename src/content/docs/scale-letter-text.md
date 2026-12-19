Letters that scale up from nothing in sequence.

### Usage

```tsx showLineNumbers
import ScaleLetterText from "@/components/ui/scale-letter-text"
```

```tsx showLineNumbers
<ScaleLetterText text="Hello World" />
```

### Customization Example

```tsx showLineNumbers
<ScaleLetterText
  className="font-display text-center text-4xl font-bold -tracking-widest text-black md:text-7xl md:leading-[5rem] dark:text-white"
  text="Scale Letter Text"
/>
```

### Props

| Prop        | Type     | Default | Description                                        |
| ----------- | -------- | ------- | -------------------------------------------------- |
| `text`      | `string` | `-`     | The text to display with scaling animation effects |
| `className` | `string` | `""`    | Additional CSS classes to apply to the container   |
