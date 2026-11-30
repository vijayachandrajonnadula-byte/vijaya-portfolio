import type { KeyboardEvent } from 'react';

/**
 * Arrow, Home and End keys for a tablist or radiogroup: focus moves to the new choice and selects it.
 * Pair it with a roving tabIndex (0 on the selected choice, -1 on the rest) so Tab enters the group once.
 */
export function arrowKeys(e: KeyboardEvent<HTMLElement>) {
  const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"], [role="radio"]'));
  const at = items.indexOf(e.target as HTMLElement);
  if (at < 0) return;
  const step: Record<string, number> = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 };
  const to = step[e.key];
  if (to === undefined) return;
  e.preventDefault();
  const next = items[(to + items.length) % items.length];
  next.focus();
  next.click();
}
