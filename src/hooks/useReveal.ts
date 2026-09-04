import { useRef } from 'react';

/**
 * useReveal — lightweight ref hook for animated sections.
 * Guarantees content is 100% visible immediately without scroll blocking.
 */
export function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  return ref;
}

