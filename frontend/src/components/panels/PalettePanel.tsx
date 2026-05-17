import { useEditorStore } from '../../stores/editorStore';

export default function PalettePanel() {
  const { palette, addPaletteColor, removePaletteColor } = useEditorStore();

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-[var(--qc-text-muted)]">已保存 {palette.length} 色</span>
        <button
          onClick={() => {
            const hex = `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
            addPaletteColor(hex);
          }}
          className="text-xs text-[var(--qc-accent)] hover:brightness-125 cursor-pointer"
        >
          + 添加
        </button>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {palette.map((color) => (
          <div key={color} className="relative group">
            <button
              onClick={() => navigator.clipboard.writeText(color)}
              className="w-full aspect-square rounded-lg cursor-pointer border border-[var(--qc-border)] active:scale-95 md:hover:scale-110 transition-transform"
              style={{ backgroundColor: color }}
              title={`点击复制 ${color}`}
            />
            <button
              onClick={(e) => { e.stopPropagation(); removePaletteColor(color); }}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[var(--qc-accent)] text-white text-xs flex items-center justify-center opacity-70 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer"
              aria-label={`删除 ${color}`}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
