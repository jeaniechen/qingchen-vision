import type { ToolType } from '../../types/element';

interface ToolbarProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
}

const TOOLS: { id: ToolType; label: string; icon: string; shortcut?: string }[] = [
  { id: 'select', label: '选择', icon: '↑', shortcut: 'V' },
  { id: 'hand', label: '拖动', icon: '✋', shortcut: 'H' },
  { id: 'text', label: '文字', icon: 'T', shortcut: 'T' },
  { id: 'rect', label: '矩形', icon: '□', shortcut: 'R' },
  { id: 'circle', label: '圆形', icon: '○', shortcut: 'O' },
  { id: 'line', label: '线条', icon: '╱', shortcut: 'L' },
  { id: 'colorpick', label: '取色', icon: '◉', shortcut: 'I' },
];

export default function Toolbar({ activeTool, onToolChange }: ToolbarProps) {
  return (
    <aside className="w-12 bg-[var(--qc-bg-panel)] border-r border-[var(--qc-border)] flex flex-col items-center py-3 gap-1 shrink-0 select-none">
      {TOOLS.map((tool) => (
        <button
          key={tool.id}
          onClick={() => onToolChange(tool.id)}
          className={`w-9 h-9 flex flex-col items-center justify-center rounded-lg text-xs transition-colors cursor-pointer ${
            activeTool === tool.id
              ? 'bg-[var(--qc-accent-bg)] text-[var(--qc-accent)]'
              : 'text-[var(--qc-text-muted)] hover:bg-[var(--qc-bg-hover)] hover:text-[var(--qc-text-primary)]'
          }`}
          title={`${tool.label}${tool.shortcut ? ` (${tool.shortcut})` : ''}`}
        >
          <span className="text-sm leading-none">{tool.icon}</span>
        </button>
      ))}
    </aside>
  );
}
