import { useCallback, useRef } from 'react';
import { rgbaToColorValue } from '../utils/color';

interface ColorSample {
  hex: string;
  rgb: string;
  hsl: string;
}

export function useColorPick() {
  const previewRef = useRef<HTMLCanvasElement>(null);

  const drawPreview = useCallback((
    sourceCanvas: HTMLCanvasElement,
    x: number,
    y: number,
    zoomLevel: number,
  ) => {
    const preview = previewRef.current;
    if (!preview) return;
    const previewSize = 120;
    const srcSize = previewSize / zoomLevel;
    preview.width = previewSize;
    preview.height = previewSize;
    const pctx = preview.getContext('2d')!;
    pctx.imageSmoothingEnabled = false;
    pctx.drawImage(
      sourceCanvas,
      Math.max(0, x - srcSize / 2),
      Math.max(0, y - srcSize / 2),
      srcSize, srcSize,
      0, 0, previewSize, previewSize,
    );
    // Crosshair
    pctx.strokeStyle = '#fff';
    pctx.lineWidth = 1;
    pctx.beginPath();
    pctx.moveTo(previewSize / 2, 0);
    pctx.lineTo(previewSize / 2, previewSize);
    pctx.moveTo(0, previewSize / 2);
    pctx.lineTo(previewSize, previewSize / 2);
    pctx.stroke();
    // Outline box
    pctx.strokeStyle = '#FF5E3A';
    pctx.lineWidth = 2;
    pctx.strokeRect(
      (previewSize - srcSize) / 2,
      (previewSize - srcSize) / 2,
      srcSize, srcSize,
    );
  }, []);

  const pickColor = useCallback((
    canvas: HTMLCanvasElement,
    clientX: number,
    clientY: number,
    zoomLevel: number,
  ): { color: ColorSample; pos: { x: number; y: number } } | null => {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return null;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const pixel = ctx.getImageData(x, y, 1, 1).data;
    const color = rgbaToColorValue(pixel[0], pixel[1], pixel[2], pixel[3]);

    drawPreview(canvas, x, y, zoomLevel);

    return { color, pos: { x, y } };
  }, [drawPreview]);

  return { pickColor, previewRef };
}
