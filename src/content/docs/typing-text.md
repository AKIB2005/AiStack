### When to use

- Types text out character by character with a blinking cursor, once or on repeat.

### Usage

```tsx
import TypingText from "@/components/ui/typing-text";

export function Example() {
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
```
