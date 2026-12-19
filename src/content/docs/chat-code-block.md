### When to use

- Code inside model answers
- Snippets with a file name and copy button

### Usage

```tsx
import { CodeBlock, CodeBlockGroup, CodeBlockCode } from "@/components/ui/chat-code-block";

<CodeBlock>
  <CodeBlockGroup className="border-b px-4 py-2">counter.tsx</CodeBlockGroup>
  <CodeBlockCode code={code} language="tsx" />
</CodeBlock>
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| code (CodeBlockCode) | `string` |  | Required. Source code |
| language | `string` | `'tsx'` | Highlighter language |
| theme | `string` | `'github-light'` | Highlighter theme name |
| className | `string` |  | Classes on each part |
