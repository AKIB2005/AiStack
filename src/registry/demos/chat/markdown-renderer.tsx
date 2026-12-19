"use client";

import { Markdown } from "@/registry/aistack/chat/markdown-renderer";

const CONTENT = `### Release checklist

Ship **v2.4** after these pass:

1. Run the migration on staging
2. Smoke-test checkout
3. Post the changelog

- Owner: *Priya*
- Window: Thursday 14:00 UTC

Use \`pnpm release\` to tag the build:

\`\`\`bash
pnpm release --tag v2.4.0
\`\`\`
`;

export default function MarkdownRendererDemo() {
  return (
    <div className="w-full max-w-md text-sm text-foreground [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_li]:ml-4 [&_ol]:list-decimal [&_p]:my-2 [&_ul]:list-disc">
      <Markdown>{CONTENT}</Markdown>
    </div>
  );
}
