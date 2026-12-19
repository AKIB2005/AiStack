"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CodeBlock, CodeBlockCode, CodeBlockGroup } from "@/registry/aistack/chat/chat-code-block";

const code = `import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}`;

export default function ChatCodeBlockDemo() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-lg">
      <CodeBlock>
        <CodeBlockGroup className="border-b border-border py-2 pr-2 pl-4">
          <div className="flex items-center gap-2">
            <div className="rounded bg-primary/10 px-2 py-1 text-xs font-medium text-primary">React</div>
            <span className="text-sm text-muted-foreground">counter.tsx</span>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy} aria-label="Copy code">
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
        </CodeBlockGroup>
        <CodeBlockCode code={code} language="tsx" />
      </CodeBlock>
    </div>
  );
}
