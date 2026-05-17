import { useEffect, useRef, useCallback } from 'react';
import { useEditorStore } from '../stores/editorStore';

export function usePinchZoom(containerRef: React.RefObject<HTMLElement | null>) {
  const pinchRef = useRef({ dist: 0, zoom: 1 });

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (e.touches.length !== 2) return;
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (pinchRef.current.dist > 0) {
      const delta = dist / pinchRef.current.dist;
      const newZoom = Math.max(0.1, Math.min(5, pinchRef.current.zoom * delta));
      useEditorStore.getState().setCanvas({ zoom: newZoom });
    }
    pinchRef.current = { dist, zoom: useEditorStore.getState().canvas.zoom };
  }, []);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchRef.current = { dist: Math.sqrt(dx * dx + dy * dy), zoom: useEditorStore.getState().canvas.zoom };
    }
  }, []);

  const handleTouchEnd = useCallback(() => {
    pinchRef.current = { dist: 0, zoom: 1 };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('touchstart', handleTouchStart, { passive: false });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd);
    return () => {
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd]);
}
