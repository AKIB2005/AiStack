### When to use

- Starter prompts in an empty chat
- Autocomplete lists that highlight what was typed

### Usage

```tsx
import { PromptSuggestion } from "@/components/ui/prompt-suggestion";

<PromptSuggestion onClick={() => setInput("Summarize")}>Summarize</PromptSuggestion>
<PromptSuggestion highlight="how to">How to deploy a Next.js app</PromptSuggestion>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode` |  | Required. Suggestion text |
| highlight | `string` |  | Text to highlight; switches to list style |
| variant / size | `Button variant / size` |  | Button styling |
| ...button props |  |  | onClick and others |
