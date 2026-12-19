A diff view with inline review comments, replies and reactions on code lines.

### Usage

```tsx showLineNumbers
import GithubInlineComments from "@/components/ui/inline-code-comments"
```

```tsx showLineNumbers
<GithubInlineComments
  fileName="src/server.ts"
  diff={[
    { kind: "hunk", content: "@@ -10,8 +10,10 @@" },
    { kind: "context", old: 10, new: 10, content: "export async function getUserName(id: string) },
    { kind: "del", old: 12, new: null, content: "  const user = cache.get(id)" },
    { kind: "add", old: null, new: 12, content: "  let user = cache.get(id)" },
  ]}
/>
```

### Props

| Prop       | Type              | Default | Description                      |
| ---------- | ----------------- | ------- | -------------------------------- |
| `diff`     | `readonly Line[]` | `-`     | Array of diff lines to display   |
| `fileName` | `string`          | `-`     | Name of the file being displayed |
