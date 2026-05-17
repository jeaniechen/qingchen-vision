import { useState } from 'react';
import { useEditorStore } from '../../stores/editorStore';
import type { ToolType } from '../../types/element';

interface MobileFloatingBarProps {
  onOpenSheet: (tab: 'properties' | 'layers' | 'palette') => void;
}

export default function MobileFloatingBar({ onOpenSheet }: MobileFloatingBarProps) {
  const { selectedId, elements, setActiveTool } = useEditorStore();
  const [shapeMenuOpen, setShapeMenuOpen] = useState(false);

  const selectedElement = selectedId ? elements.find((e) => e.id === selectedId) : null;

  const handleTool = (tool: ToolType) => {
    setActiveTool(tool);
    setShapeMenuOpen(false);
  };

  // 状态一：未选中 → 创作入口
  if (!selectedElement) {
    return (
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 12px) + 12px)' }}>
        <div className="pointer-events-auto flex items-center gap-0.5 px-2 py-1.5 rounded-2xl bg-white/80 backdrop-blur-xl border border-[var(--qc-border)] shadow-lg">
          <PillButton onClick={() => handleTool('text')}>+ 文字</PillButton>
          <div className="relative">
            <PillButton onClick={() => setShapeMenuOpen(!shapeMenuOpen)} active={shapeMenuOpen}>
              + 形状 ▾
            </PillButton>
            {shapeMenuOpen && (
              <div className="absolute bottom-full left-0 mb-2 bg-[var(--qc-bg-panel)] rounded-xl border border-[var(--qc-border)] shadow-lg py-1 min-w-[100px]">
                <MenuItem onClick={() => handleTool('rect')}>□ 矩形</MenuItem>
                <MenuItem onClick={() => handleTool('circle')}>○ 圆形</MenuItem>
                <MenuItem onClick={() => handleTool('line')}>╱ 线条</MenuItem>
              </div>
            )}
          </div>
          <PillButton onClick={() => handleTool('colorpick')}>◉ 取色</PillButton>
          <PillButton onClick={() => onOpenSheet('layers')}>图层</PillButton>
        </div>
      </div>
    );
  }

  // 状态二：已选中 → 属性入口
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 12px) + 12px)' }}>
      <div className="pointer-events-auto flex items-center gap-0.5 px-2 py-1.5 rounded-2xl bg-white/80 backdrop-blur-xl border border-[var(--qc-border)] shadow-lg">
        <PillButton onClick={() => onOpenSheet('properties')}>
          {selectedElement.name || selectedElement.type}
        </PillButton>
        <PillButton onClick={() => onOpenSheet('properties')}>
          {selectedElement.type === 'text' ? '色' : '填'}
        </PillButton>
        <PillButton onClick={() => onOpenSheet('properties')}>
          {Math.round(selectedElement.width)}×{Math.round(selectedElement.height)}
        </PillButton>
        <PillButton onClick={() => onOpenSheet('properties')} active>···</PillButton>
      </div>
    </div>
  );
}

function PillButton({ children, onClick, active }: { children: React.ReactNode; onClick: () => void; active?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 text-xs font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
        active
          ? 'bg-[var(--qc-accent-bg)] text-[var(--qc-accent)]'
          : 'text-[var(--qc-text-primary)] hover:bg-[var(--qc-bg-hover)]'
      }`}
    >
      {children}
    </button>
  );
}

function MenuItem({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-4 py-2.5 text-sm text-[var(--qc-text-primary)] hover:bg-[var(--qc-bg-hover)] transition-colors cursor-pointer"
    >
      {children}
    </button>
  );
}
