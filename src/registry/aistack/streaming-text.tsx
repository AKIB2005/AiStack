"use client";

import { useEffect, useRef, useState } from "react";

/**
 * StreamingText: shows text the way a model streams it, a few characters at a
 * time with a blinking caret. Pass `text` and it animates; change `text` to restart.
 */
export interface StreamingTextProps {
  text: string;
  /** Characters per tick. */
  chunk?: number;
  /** Milliseconds between ticks. */
  speed?: number;
  onDone?: () => void;
  className?: string;
}

export function StreamingText({ text, chunk = 3, speed = 30, onDone, className = "" }: StreamingTextProps) {
  const [state, setState] = useState({ text, shown: 0 });
  // A new text restarts the stream (state reset during render, not in an effect).
  if (state.text !== text) setState({ text, shown: 0 });
  const shown = state.text === text ? state.shown : 0;
  const done = shown >= text.length;

  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  });

  useEffect(() => {
    if (done) {
      onDoneRef.current?.();
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduce ? text.length : chunk;
    const id = window.setInterval(() => {
      setState((s) => (s.text === text ? { text, shown: Math.min(s.shown + step, text.length) } : s));
    }, reduce ? 0 : speed);
    return () => window.clearInterval(id);
  }, [text, chunk, speed, done]);

  return (
    <p className={`whitespace-pre-wrap leading-relaxed ${className}`} aria-busy={!done}>
      {text.slice(0, shown)}
      {!done && <span className="ab-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-current" aria-hidden />}
      <style>{`.ab-caret{animation:ab-blink 1s steps(1) infinite}@keyframes ab-blink{50%{opacity:0}}`}</style>
    </p>
  );
}

export default StreamingText;
