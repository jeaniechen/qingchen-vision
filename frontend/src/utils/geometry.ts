import type { DesignElement } from '../types/element';

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

export function hitTest(
  x: number,
  y: number,
  element: DesignElement
): boolean {
  const { x: ex, y: ey, width, height, rotation } = element;

  if (rotation !== 0) {
    const cx = ex + width / 2;
    const cy = ey + height / 2;
    const rad = (-rotation * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const dx = x - cx;
    const dy = y - cy;
    const rx = dx * cos - dy * sin + cx;
    const ry = dx * sin + dy * cos + cy;
    return rx >= ex && rx <= ex + width && ry >= ey && ry <= ey + height;
  }

  return x >= ex && x <= ex + width && y >= ey && y <= ey + height;
}
