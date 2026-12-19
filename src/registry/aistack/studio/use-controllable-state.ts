"use client";

import * as React from "react";

type SetStateFn<T> = (prevState: T) => T;

interface UseControllableStateParams<T> {
  prop?: T | undefined;
  defaultProp: T;
  onChange?: (state: T) => void;
  caller?: string;
}

/**
 * State that can be controlled (`prop` + `onChange`) or uncontrolled
 * (`defaultProp`), with the same setter API as `React.useState`.
 */
export function useControllableState<T>({
  prop,
  defaultProp,
  onChange = () => {},
}: UseControllableStateParams<T>): [
  T,
  React.Dispatch<React.SetStateAction<T>>,
] {
  const [uncontrolled, setUncontrolled] = React.useState(defaultProp);
  const isControlled = prop !== undefined;
  const value = isControlled ? (prop as T) : uncontrolled;
  const onChangeRef = React.useRef(onChange);
  React.useEffect(() => {
    onChangeRef.current = onChange;
  });

  const setValue = React.useCallback<React.Dispatch<React.SetStateAction<T>>>(
    (next) => {
      if (isControlled) {
        const resolved =
          typeof next === "function"
            ? (next as SetStateFn<T>)(prop as T)
            : next;
        if (resolved !== prop) onChangeRef.current(resolved);
      } else {
        setUncontrolled((prev) => {
          const resolved =
            typeof next === "function" ? (next as SetStateFn<T>)(prev) : next;
          if (resolved !== prev) onChangeRef.current(resolved);
          return resolved;
        });
      }
    },
    [isControlled, prop],
  );

  return [value, setValue];
}
