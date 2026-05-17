import { useEditorStore } from '../../stores/editorStore';

interface TopBarProps {
  projectName: string;
  onBack: () => void;
}

export default function TopBar({ projectName, onBack }: TopBarProps) {
  const { undo, redo, setCanvas, canvas, undoStack, redoStack } = useEditorStore();

  return (
    <header className="flex items-center justify-between px-3 py-2 md:relative shrink-0 select-none
      bg-white/70 backdrop-blur-xl md:bg-[var(--qc-bg-panel)] md:backdrop-blur-none
      border-0 md:border-b md:border-[var(--qc-border)]
      fixed top-0 left-0 right-0 z-30 md:static"
      style={{ paddingTop: 'max(env(safe-area-inset-top, 0px), 8px)' }}
    >
      <div className="flex items-center gap-2 md:gap-3">
        <button
          onClick={onBack}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[var(--qc-bg-hover)] text-[var(--qc-text-muted)] hover:text-[var(--qc-text-primary)] transition-colors cursor-pointer text-sm"
          title="返回"
        >
          ←
        </button>
        <h1 className="text-sm font-medium truncate max-w-[120px] md:max-w-none">{projectName || '清橙视觉'}</h1>
      </div>

      <div className="flex items-center gap-1">
        {/* 撤销 / 重做 */}
        <button
          onClick={undo}
          disabled={undoStack.length === 0}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-sm hover:bg-[var(--qc-bg-hover)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          title="撤销"
        >
          ↶
        </button>
        <button
          onClick={redo}
          disabled={redoStack.length === 0}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-sm hover:bg-[var(--qc-bg-hover)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          title="重做"
        >
          ↷
        </button>

        {/* Desktop: zoom + grid */}
        <div className="hidden md:flex items-center gap-1">
          <div className="w-px h-5 bg-[var(--qc-border)] mx-1" />

          <button
            onClick={() => setCanvas({ zoom: Math.max(0.1, canvas.zoom - 0.1) })}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-sm hover:bg-[var(--qc-bg-hover)] transition-colors cursor-pointer"
          >
            −
          </button>
          <span className="text-xs text-[var(--qc-text-muted)] min-w-10 text-center">
            {Math.round(canvas.zoom * 100)}%
          </span>
          <button
            onClick={() => setCanvas({ zoom: Math.min(5, canvas.zoom + 0.1) })}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-sm hover:bg-[var(--qc-bg-hover)] transition-colors cursor-pointer"
          >
            +
          </button>

          <div className="w-px h-5 bg-[var(--qc-border)] mx-1" />

          <button
            onClick={() => setCanvas({ showGrid: !canvas.showGrid })}
            className={`px-2 h-8 flex items-center justify-center rounded-lg text-xs transition-colors cursor-pointer ${
              canvas.showGrid
                ? 'bg-[var(--qc-accent-bg)] text-[var(--qc-accent)]'
                : 'hover:bg-[var(--qc-bg-hover)] text-[var(--qc-text-muted)]'
            }`}
          >
            网格
          </button>
        </div>

        {/* 导出 */}
        <button
          onClick={() => {
            const stage = document.querySelector('canvas');
            if (!stage) return;
            const link = document.createElement('a');
            link.download = `${projectName || '清橙视觉'}.png`;
            link.href = stage.toDataURL('image/png');
            link.click();
          }}
          className="px-3 h-8 flex items-center justify-center rounded-lg text-xs font-medium bg-[var(--qc-accent)] hover:bg-[var(--qc-accent-hover)] text-white transition-colors cursor-pointer"
        >
          导出
        </button>
      </div>
    </header>
  );
}
