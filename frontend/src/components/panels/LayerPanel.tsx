import { useEditorStore } from '../../stores/editorStore';

export default function LayerPanel() {
  const { elements, selectedId, updateElement, moveLayer } = useEditorStore();

  if (elements.length === 0) {
    return (
      <div className="py-8 text-center text-[var(--qc-text-dim)] text-xs">
        暂无图层<br />添加元素后显示
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {[...elements].reverse().map((el, i) => (
        <div
          key={el.id}
          onClick={() => useEditorStore.getState().setSelected(el.id)}
          className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
            selectedId === el.id
              ? 'bg-[var(--qc-accent-bg)] ring-1 ring-[var(--qc-accent)]/30'
              : 'hover:bg-[var(--qc-bg-hover)]'
          }`}
        >
          <span className="text-xs text-[var(--qc-text-muted)] w-5 text-right">
            {elements.length - i}
          </span>
          <span className="text-xs flex-1 truncate">{el.name || el.type}</span>
          <div className="flex gap-0.5">
            <button
              onClick={(e) => { e.stopPropagation(); updateElement(el.id, { visible: !el.visible }); }}
              className={`w-5 h-5 rounded text-xs cursor-pointer ${el.visible ? 'text-[var(--qc-text-muted)]' : 'text-[var(--qc-text-dim)]'}`}
              title={el.visible ? '隐藏' : '显示'}
            >
              {el.visible ? '⊙' : '⊘'}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); updateElement(el.id, { locked: !el.locked }); }}
              className={`w-5 h-5 rounded text-xs cursor-pointer ${el.locked ? 'text-[var(--qc-accent)]' : 'text-[var(--qc-text-dim)]'}`}
              title={el.locked ? '解锁' : '锁定'}
            >
              {el.locked ? '⊠' : '⊡'}
            </button>
            <button onClick={(e) => { e.stopPropagation(); moveLayer(el.id, 'up'); }}
              disabled={i === 0}
              className="w-5 h-5 rounded text-xs text-[var(--qc-text-dim)] disabled:opacity-30 cursor-pointer" title="上移">↑</button>
            <button onClick={(e) => { e.stopPropagation(); moveLayer(el.id, 'down'); }}
              disabled={i === elements.length - 1}
              className="w-5 h-5 rounded text-xs text-[var(--qc-text-dim)] disabled:opacity-30 cursor-pointer" title="下移">↓</button>
          </div>
        </div>
      ))}
    </div>
  );
}
