import { useState, useRef, useCallback } from 'react';
import { useEditorStore } from '../../stores/editorStore';
import { useColorPick } from '../../hooks/useColorPick';
import ImageUploader from './ImageUploader';

interface ColorPickerProps {
  onClose: () => void;
}

export default function ColorPicker({ onClose }: ColorPickerProps) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [color, setColor] = useState<{ hex: string; rgb: string; hsl: string } | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(4);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { addPaletteColor } = useEditorStore();
  const { pickColor, previewRef } = useColorPick();

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const maxW = canvas.parentElement?.clientWidth || 400;
        const maxH = 400;
        let w = img.naturalWidth;
        let h = img.naturalHeight;
        if (w > maxW) { h = h * (maxW / w); w = maxW; }
        if (h > maxH) { w = w * (maxH / h); h = maxH; }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, w, h);
        setImage(img);
        (img as any)._displayW = w;
        (img as any)._displayH = h;
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }, []);

  const handleInteraction = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const result = pickColor(canvas, clientX, clientY, zoomLevel);
    if (result) {
      setColor(result.color);
      setPos(result.pos);
    }
  }, [pickColor, zoomLevel]);

  const handleCopy = useCallback((text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-4">
      <div className="bg-[var(--qc-bg-panel)] rounded-none md:rounded-2xl border-0 md:border border-[var(--qc-border)] shadow-2xl w-full h-full md:max-w-lg md:h-auto md:max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--qc-border)] shrink-0">
          <h2 className="text-sm font-semibold flex items-center gap-2">
            <span>◉</span> 色彩吸附
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-[var(--qc-bg-hover)] text-[var(--qc-text-muted)] hover:text-[var(--qc-text-primary)] transition-colors cursor-pointer text-base"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {!image ? (
            <ImageUploader onImage={handleFile} />
          ) : (
            <div className="p-4 space-y-4">
              <div
                ref={containerRef}
                className="relative rounded-xl overflow-hidden bg-[var(--qc-bg-canvas)] border border-[var(--qc-border)] cursor-crosshair select-none touch-none"
                onPointerMove={(e) => handleInteraction(e.clientX, e.clientY)}
                onPointerDown={(e) => handleInteraction(e.clientX, e.clientY)}
              >
                <canvas ref={canvasRef} className="block max-w-full" />
                {color && (
                  <div
                    className="absolute w-6 h-6 rounded-full border-2 border-white shadow-lg pointer-events-none -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: pos.x, top: pos.y,
                      backgroundColor: color.hex,
                      boxShadow: '0 0 0 2px rgba(0,0,0,0.3), 0 0 0 4px white, 0 4px 12px rgba(0,0,0,0.5)',
                    }}
                  />
                )}
              </div>

              <div className="flex flex-col md:flex-row gap-4">
                <div className="rounded-xl overflow-hidden border border-[var(--qc-border)] bg-[var(--qc-bg-canvas)] shrink-0 mx-auto md:mx-0">
                  <canvas ref={previewRef} width={120} height={120} className="block" />
                </div>

                <div className="flex-1 space-y-3">
                  {color ? (
                    <>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl border border-[var(--qc-border)] shrink-0"
                          style={{ backgroundColor: color.hex }} />
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-[var(--qc-text-muted)]">HEX</span>
                            <button onClick={() => handleCopy(color.hex)}
                              className="text-xs text-[var(--qc-accent)] hover:brightness-125 cursor-pointer">
                              {copied ? '已复制' : '复制'}
                            </button>
                          </div>
                          <code className="text-sm font-mono text-[var(--qc-text-primary)]">{color.hex}</code>
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-[var(--qc-text-muted)]">RGB</span>
                        <code className="text-sm font-mono text-[var(--qc-text-primary)] block mt-0.5">{color.rgb}</code>
                      </div>
                      <div>
                        <span className="text-xs text-[var(--qc-text-muted)]">HSL</span>
                        <code className="text-sm font-mono text-[var(--qc-text-primary)] block mt-0.5">{color.hsl}</code>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button onClick={() => { addPaletteColor(color.hex); handleCopy(color.hex); }}
                          className="flex-1 py-2.5 text-xs font-medium rounded-lg bg-[var(--qc-accent-bg)] text-[var(--qc-accent)] hover:bg-[var(--qc-accent)]/20 transition-colors cursor-pointer active:scale-95">
                          + 存到调色板
                        </button>
                        <button onClick={() => handleCopy(color.hex)}
                          className="flex-1 py-2.5 text-xs font-medium rounded-lg bg-[var(--qc-bg-toolbar)] text-[var(--qc-text-primary)] hover:bg-[var(--qc-bg-hover)] transition-colors cursor-pointer active:scale-95">
                          复制 HEX
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-xs text-[var(--qc-text-dim)]">触摸图片查看颜色</p>
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-xs text-[var(--qc-text-muted)] shrink-0">放大</span>
                    <input type="range" min={2} max={8} value={zoomLevel}
                      onChange={(e) => setZoomLevel(Number(e.target.value))} className="flex-1" />
                    <span className="text-xs text-[var(--qc-text-muted)] shrink-0">{zoomLevel}x</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-[var(--qc-border)]">
                <label className="flex-1 py-2.5 text-xs text-center rounded-lg bg-[var(--qc-bg-toolbar)] text-[var(--qc-text-muted)] hover:bg-[var(--qc-bg-hover)] hover:text-[var(--qc-text-primary)] cursor-pointer transition-colors active:scale-95">
                  换一张图片
                  <input type="file" accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                    className="hidden" />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
