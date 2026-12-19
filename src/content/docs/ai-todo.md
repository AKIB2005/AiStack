### Usage

With no `todos`, the component plays the demo above. Pass `todos` and it draws your agent's list. The shape is the one coding agents use for their to-do tool: `content`, `activeForm` for how it reads while it runs, and a `status` of `pending`, `in_progress` or `completed`. So the input of a `todo_write` tool call maps straight in.

```tsx
"use client";

import { isToolUIPart, type UIMessage } from "ai";
import AITodo, { type TodoItem } from "@/components/ui/ai-todo";

/** The latest list the agent wrote in this message. */
export function TodoPart({ message }: { message: UIMessage }) {
  const call = message.parts
    .filter(isToolUIPart)
    .findLast((part) => part.type === "tool-todo_write");

  const todos = (call?.input as { todos?: Omit<TodoItem, "id">[] } | undefined)
    ?.todos;
  if (!todos) {
    return null;
  }

  return (
    <AITodo
      todos={todos.map((todo) => ({ ...todo, id: todo.content }))}
    />
  );
}
```

A finished task stays struck through in place for a moment, so you see it happen, then moves to Done. Tasks that were already finished when the list mounts start in Done. The root carries `data-state="running"` or `"done"`, and each row its status.
