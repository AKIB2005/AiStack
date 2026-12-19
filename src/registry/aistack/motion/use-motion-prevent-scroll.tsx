/* Copyright (c) 2024 ibelick. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
'use client';

import { useEffect, useLayoutEffect } from 'react';

export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface PreventScrollOptions {
  /** Whether the scroll lock should be disabled. */
  isDisabled?: boolean;
}

let lockCount = 0;
let restore: (() => void) | null = null;

function lockScroll() {
  const { documentElement: html, body } = document;
  const scrollbarWidth = window.innerWidth - html.clientWidth;
  const previous = {
    overflow: html.style.overflow,
    paddingRight: html.style.paddingRight,
    overscroll: body.style.overscrollBehavior,
  };
  html.style.overflow = 'hidden';
  body.style.overscrollBehavior = 'none';
  if (scrollbarWidth > 0) {
    html.style.paddingRight = `${scrollbarWidth}px`;
  }
  return () => {
    html.style.overflow = previous.overflow;
    html.style.paddingRight = previous.paddingRight;
    body.style.overscrollBehavior = previous.overscroll;
  };
}

/**
 * Locks page scrolling while a modal is open. Nested locks are counted, so the
 * page only scrolls again when the last one is released.
 */
export function usePreventScroll(options: PreventScrollOptions = {}) {
  const { isDisabled } = options;

  useIsomorphicLayoutEffect(() => {
    if (isDisabled) return;
    lockCount++;
    if (lockCount === 1) restore = lockScroll();
    return () => {
      lockCount--;
      if (lockCount === 0) {
        restore?.();
        restore = null;
      }
    };
  }, [isDisabled]);
}
