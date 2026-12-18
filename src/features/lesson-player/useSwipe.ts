import { useRef, type PointerEvent } from 'react';

const THRESHOLD = 60;

/** Element is inside a region that owns horizontal gestures (drag and drop, scrollers, inputs). */
function ownsGesture(target: EventTarget | null): boolean {
  let el = target instanceof HTMLElement ? target : null;
  if (el?.closest('[data-no-swipe], input, textarea, select, [contenteditable="true"]'))
    return true;
  while (el && el !== document.body) {
    const style = getComputedStyle(el);
    if (/(auto|scroll)/.test(style.overflowX) && el.scrollWidth > el.clientWidth) return true;
    el = el.parentElement;
  }
  return false;
}

/** Horizontal swipe for touch and pen (mouse drags are ignored). */
export function useSwipe({ onLeft, onRight }: { onLeft: () => void; onRight: () => void }) {
  const start = useRef<{ x: number; y: number; t: number } | null>(null);
  return {
    onPointerDown: (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || ownsGesture(e.target)) {
        start.current = null;
        return;
      }
      start.current = { x: e.clientX, y: e.clientY, t: Date.now() };
    },
    onPointerUp: (e: PointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) < THRESHOLD || Math.abs(dx) < Math.abs(dy) * 1.5 || Date.now() - s.t > 800)
        return;
      if (dx < 0) onLeft();
      else onRight();
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };
}
