import { useRef, useState, type MouseEvent, type PointerEvent } from "react";

interface UseSwipeAndSweepOptions {
  onNext: () => void;
  onPrev: () => void;
  threshold?: number;
}

/**
 * Provides unified desktop mouse + mobile touch horizontal drag-to-swipe
 * along with smooth left-to-right mouse hover parallax & light-sheen sweep coordinates.
 */
export function useSwipeAndSweep({
  onNext,
  onPrev,
  threshold = 42,
}: UseSwipeAndSweepOptions) {
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [sweep, setSweep] = useState({ x: 0.5, y: 0.5, active: false });

  const handlePointerDown = (e: PointerEvent<HTMLElement>) => {
    // Ignore clicks originating on interactive buttons or links
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, input, select, textarea")) return;

    startX.current = e.clientX;
    startY.current = e.clientY;
    isDraggingRef.current = true;
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback when pointer capture isn't supported
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      setSweep({ x: nx, y: ny, active: true });
    }

    if (!isDraggingRef.current || startX.current === null || startY.current === null) return;

    const dx = e.clientX - startX.current;
    const dy = e.clientY - startY.current;
    // Only engage horizontal drag visual feedback if movement is mostly horizontal
    if (Math.abs(dx) > Math.abs(dy) * 0.75) {
      setDragOffset(Math.max(-90, Math.min(90, dx * 0.55)));
    }
  };

  const finishDrag = (e: PointerEvent<HTMLElement>) => {
    if (!isDraggingRef.current || startX.current === null) return;
    const dx = e.clientX - startX.current;

    if (Math.abs(dx) >= threshold) {
      if (dx < 0) onNext();
      else onPrev();
    }

    startX.current = null;
    startY.current = null;
    isDraggingRef.current = false;
    setIsDragging(false);
    setDragOffset(0);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      setSweep({ x: nx, y: ny, active: true });
    }
  };

  const handlePointerLeave = () => {
    setSweep((prev) => ({ ...prev, active: false }));
    if (isDraggingRef.current) {
      startX.current = null;
      startY.current = null;
      isDraggingRef.current = false;
      setIsDragging(false);
      setDragOffset(0);
    }
  };

  // Subtle left-to-right parallax shift (-10px to +10px) + subtle hover zoom
  const parallaxX = sweep.active ? (sweep.x - 0.5) * -18 : 0;
  const parallaxY = sweep.active ? (sweep.y - 0.5) * -10 : 0;

  return {
    dragOffset,
    isDragging,
    sweep,
    imageStyle: {
      transform: `translate3d(${dragOffset + parallaxX}px, ${parallaxY}px, 0) scale(${
        sweep.active || isDragging ? 1.045 : 1.0
      })`,
      transition: isDragging
        ? "transform 60ms linear"
        : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
    },
    sheenStyle: {
      opacity: sweep.active ? 1 : 0,
      background: `radial-gradient(460px circle at ${sweep.x * 100}% ${
        sweep.y * 100
      }%, rgba(246, 243, 228, 0.22), rgba(246, 243, 228, 0.05) 45%, transparent 72%)`,
      transition: "opacity 280ms ease-out",
    },
    bind: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onMouseMove: handleMouseMove,
      onMouseLeave: handlePointerLeave,
    },
  };
}
