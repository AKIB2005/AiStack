"use client";

import TypingText from "@/registry/aistack/anim/typing-text";

export default function TypingTextDemo() {
  return (
    <div className="min-w-96 max-w-96 rounded-sm bg-gray-800 px-4 py-2 text-yellow-400 shadow-lg">
      <TypingText
        text="> npx shadcn@latest add typing-text"
        delay={32}
        repeat
        grow={false}
        alwaysVisibleCount={1}
        smooth={false}
        waitTime={1000}
        hideCursorOnComplete={false}
      />
    </div>
  );
}
