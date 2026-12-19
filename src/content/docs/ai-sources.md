### Usage

With no `sources`, the component shows the demo above. Pass `sources` and it draws the pages your reply used, in order. The AI SDK sends them as `source-url` parts, so they map straight in. The reply itself only shows when you pass `answer`, since your chat already draws it.

```tsx
"use client";

import type { UIMessage } from "ai";
import AISources from "@/components/ui/ai-sources";

export function MessageSources({ message }: { message: UIMessage }) {
  const sources = message.parts.flatMap((part) =>
    part.type === "source-url"
      ? [{ id: part.sourceId, url: part.url, title: part.title }]
      : []
  );
  return sources.length > 0 ? <AISources sources={sources} /> : null;
}
```

Each site gets a colour from its name, so the same site keeps the same mark in every reply. Add a `snippet` to a source to show the line that backs the reply. The root carries `data-state="open"` or `"closed"`.
