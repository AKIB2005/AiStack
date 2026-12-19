### When to use

- Articles, changelogs and long docs

### Usage

```tsx
import { ScrollProgress } from "@/components/ui/scroll-progress-bar";

<ScrollProgress className="fixed top-0 bg-sky-500" />
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| containerRef | `RefObject<HTMLDivElement \| null>` |  | Track a scroll container instead of the page |
| springOptions | `SpringOptions` |  | Smooth the fill |
| className | `string` |  | Bar color and position |
