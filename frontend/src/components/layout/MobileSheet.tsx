import { useState, useEffect, useRef, useCallback } from 'react';
import PropertyPanel from '../panels/PropertyPanel';
import LayerPanel from '../panels/LayerPanel';
import PalettePanel from '../panels/PalettePanel';

type TabId = 'properties' | 'layers' | 'palette';

const TABS: { id: TabId; label: string }[] = [
  { id: 'properties', label: '属性' },
  { id: 'layers', label: '图层' },
  { id: 'palette', label: '调色板' },
];

interface MobileSheetProps {
  open: boolean;
  defaultTab?: TabId;
  onClose: () => void;
}

export default function MobileSheet({ open, defaultTab = 'properties', onClose }: MobileSheetProps) {
  const [tab, setTab] = useState<TabId>(defaultTab);
  const [sheetHeight, setSheetHeight] = useState(45); // vh
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const startY = useRef(0);
  const startHeight = useRef(45);

  useEffect(() => {
    if (open) {
      setTab(defaultTab);
      setSheetHeight(45);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open, defaultTab]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    dragging.current = true;
    startY.current = e.clientY;
    startHeight.current = sheetHeight;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [sheetHeight]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dy = startY.current - e.clientY; // 上滑为正
    const vhPx = window.innerHeight / 100;
    const deltaVh = dy / vhPx;
    const newHeight = Math.max(30, Math.min(75, startHeight.current + deltaVh));
    setSheetHeight(newHeight);
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    dragging.current = false;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    // 如果已经拖到很低，关闭
    const dy = startY.current - e.clientY;
    const vhPx = window.innerHeight / 100;
    const deltaVh = dy / vhPx;
    if (startHeight.current + deltaVh < 32) {
      onClose();
    }
  }, [onClose]);

  if (!open) return null;

  return (
    <div className="md:hidden fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        className="absolute bottom-0 left-0 right-0 bg-[var(--qc-bg-panel)] rounded-t-2xl flex flex-col animate-slide-up shadow-[var(--qc-shadow-elevated)]"
        style={{ height: `${sheetHeight}vh` }}
      >
        {/* Drag handle */}
        <div
          className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing touch-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <div className="w-10 h-1.5 rounded-full bg-[var(--qc-border)]" />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[var(--qc-border)] px-4 shrink-0">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-3 text-sm font-medium transition-colors cursor-pointer ${
                tab === t.id
                  ? 'text-[var(--qc-accent)] border-b-2 border-[var(--qc-accent)]'
                  : 'text-[var(--qc-text-muted)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {tab === 'properties' && <PropertyPanel />}
          {tab === 'layers' && <LayerPanel />}
          {tab === 'palette' && <PalettePanel />}
        </div>
      </div>
    </div>
  );
}
