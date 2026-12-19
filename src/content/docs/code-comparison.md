Two syntax-highlighted code panes side by side, with diff, highlight and focus notation.

### When to use

- Before and after refactors in docs
- Migration guides and changelogs

### Usage

```tsx
import { CodeComparison } from "@/components/ui/code-comparison"
```

```tsx
<CodeComparison beforeCode={beforeCode} afterCode={afterCode} />
```

`darkTheme` applies wherever your Tailwind `dark` variant matches, so no theme provider is required.

### Props

| Prop             | Type     | Default        | Description                                            |
| ---------------- | -------- | -------------- | ------------------------------------------------------ |
| `className`      | `string` | `-`            | The class name to be applied to the component          |
| `beforeCode`     | `string` | `-`            | The code snippet to display in the "before" section    |
| `afterCode`      | `string` | `-`            | The code snippet to display in the "after" section     |
| `language`       | `string` | `-`            | The language of the code snippets (e.g., "typescript") |
| `filename`       | `string` | `-`            | The filename to display for the code snippets          |
| `lightTheme`     | `string` | `github-light` | The theme to use for light mode                        |
| `darkTheme`      | `string` | `github-dark`  | The theme to use for dark mode                         |
| `highlightColor` | `string` | `"#ff3333"`    | The color to use for highlighting the code snippets    |
