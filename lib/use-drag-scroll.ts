import { useEffect, useRef, type RefObject } from 'react';

/** Movement in pixels after which a press counts as a drag, not a click. */
const DRAG_SLOP = 6;
/** A drag at least this long moves on by one, even if let go before halfway. */
const STEP_AFTER = 70;
const SETTLE_MS = 600;

/**
 * Lets a mouse take hold of a horizontal rail and pull it, as a finger can.
 * `onRelease` gets how far the rail was pulled: -1 back, 1 on, 0 hardly at all. The returned ref
 * is true while the click that ends a drag is being dispatched.
 */
export function useDragScroll(
  railRef: RefObject<HTMLElement>,
  onRelease: (direction: -1 | 0 | 1) => void,
): RefObject<boolean> {
  const hasDraggedRef = useRef(false);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let press: { x: number; left: number } | null = null;
    let settleTimer = 0;

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      window.clearTimeout(settleTimer);
      hasDraggedRef.current = false;
      press = { x: event.clientX, left: rail.scrollLeft };
    };
    const onMove = (event: PointerEvent) => {
      if (!press) return;
      const travelled = event.clientX - press.x;
      if (!hasDraggedRef.current && Math.abs(travelled) < DRAG_SLOP) return;
      hasDraggedRef.current = true;
      rail.dataset.dragging = 'true';
      rail.scrollLeft = press.left - travelled;
    };
    const onUp = (event: PointerEvent) => {
      if (!press) return;
      const pulled = press.x - event.clientX;
      press = null;
      if (!hasDraggedRef.current) return;
      onRelease(Math.abs(pulled) < STEP_AFTER ? 0 : pulled > 0 ? 1 : -1);
      // Snapping stays off until the rail has arrived, or it would jump there.
      settleTimer = window.setTimeout(() => delete rail.dataset.dragging, SETTLE_MS);
      window.setTimeout(() => {
        hasDraggedRef.current = false;
      }, 0);
    };

    rail.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.clearTimeout(settleTimer);
      rail.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [railRef, onRelease]);

  return hasDraggedRef;
}
