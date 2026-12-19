"use client";

import { useRef, useState } from "react";

/**
 * PromptComposer: a chat input that grows with its text, shows the model,
 * and sends on Enter (Shift+Enter for a new line).
 */
export interface PromptComposerProps {
  placeholder?: string;
  model?: string;
  disabled?: boolean;
  onSend?: (text: string) => void;
  className?: string;
}

export function PromptComposer({
  placeholder = "Ask anything, @ to add files, / for commands",
  model = "claude-sonnet",
  disabled,
  onSend,
  className = "",
}: PromptComposerProps) {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

  const send = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSend?.(text);
    setValue("");
    if (ref.current) ref.current.style.height = "auto";
  };

  return (
    <div className={`w-full max-w-xl rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm focus-within:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:focus-within:border-neutral-600 ${className}`}>
      <textarea
        ref={ref}
        rows={1}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        aria-label="Message"
        onChange={(e) => {
          setValue(e.target.value);
          e.target.style.height = "auto";
          e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            send();
          }
        }}
        className="block w-full resize-none bg-transparent px-2 py-1.5 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100"
      />
      <div className="mt-1 flex items-center gap-2 px-1">
        <button type="button" aria-label="Attach file" className="flex size-7 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.5l-8.5 8.5a5 5 0 01-7-7L14 5.5a3.3 3.3 0 014.7 4.7L10.2 18.7a1.7 1.7 0 01-2.4-2.4L15.5 8.6" /></svg>
        </button>
        <span className="rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">{model}</span>
        <button
          type="button"
          onClick={send}
          disabled={!value.trim() || disabled}
          aria-label="Send"
          className="ml-auto flex size-8 items-center justify-center rounded-full bg-neutral-900 text-white transition disabled:opacity-30 dark:bg-white dark:text-neutral-900"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
      </div>
    </div>
  );
}

export default PromptComposer;
