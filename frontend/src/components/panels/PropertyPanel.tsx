import { useEditorStore } from '../../stores/editorStore';
import ElementProperties from './ElementProperties';

export default function PropertyPanel() {
  const { elements, selectedId, canvas, updateElement, setCanvas, setActiveTool } = useEditorStore();
  const selectedElement = selectedId ? elements.find((e) => e.id === selectedId) : null;

  return (
    <div className="space-y-4">
      {!selectedElement ? (
        <div className="py-8 text-center text-[var(--qc-text-dim)] text-xs">
          选中画布元素<br />以编辑属性
        </div>
      ) : (
        <ElementProperties
          element={selectedElement}
          onChange={(props) => updateElement(selectedElement.id, props)}
        />
      )}

      {/* 画布属性 */}
      <div className="pt-4 border-t border-[var(--qc-border)]">
        <h4 className="text-xs text-[var(--qc-text-muted)] font-medium mb-3 uppercase">画布</h4>
        <CanvasSettings canvas={canvas} onChange={setCanvas} />
      </div>

      {/* 取色器入口 */}
      <div className="pt-4 border-t border-[var(--qc-border)]">
        <button
          onClick={() => setActiveTool('colorpick')}
          className="w-full py-2 text-xs font-medium rounded-lg bg-[var(--qc-accent-bg)] text-[var(--qc-accent)] hover:brightness-125 transition-colors cursor-pointer"
        >
          取色器
        </button>
      </div>
    </div>
  );
}

function CanvasSettings({ canvas, onChange }: { canvas: any; onChange: (c: any) => void }) {
  return (
    <div className="space-y-3">
      {/* 预设 */
      /* Note: importing CANVAS_PRESETS etc inline kept minimal */}
      <div>
        <label className="text-xs text-[var(--qc-text-muted)] block mb-1">预设尺寸</label>
        <select
          value={canvas.preset || ''}
          onChange={async (e) => {
            const { CANVAS_PRESETS } = await import('../../config/presets');
            const preset = CANVAS_PRESETS[e.target.value];
            if (preset) onChange({ width: preset.width, height: preset.height, preset: e.target.value });
          }}
          className="w-full bg-[var(--qc-bg-input)] text-[var(--qc-text-primary)] text-xs rounded-lg px-2 py-1.5 border border-[var(--qc-border)] cursor-pointer"
        >
          <option value="xhs-cover">小红书封面</option>
          <option value="xhs-square">小红书方形</option>
          <option value="moments">朋友圈九宫格</option>
          <option value="weibo">微博配图</option>
          <option value="ecommerce">电商主图</option>
          <option value="custom">自定义</option>
        </select>
      </div>

      <div className="flex gap-2">
        <div className="flex-1">
          <label className="text-xs text-[var(--qc-text-muted)] block mb-1">宽</label>
          <input type="number" value={canvas.width} onChange={(e) => onChange({ width: Number(e.target.value) })}
            className="w-full bg-[var(--qc-bg-input)] text-[var(--qc-text-primary)] text-xs rounded-lg px-2 py-1.5 border border-[var(--qc-border)]" />
        </div>
        <div className="flex-1">
          <label className="text-xs text-[var(--qc-text-muted)] block mb-1">高</label>
          <input type="number" value={canvas.height} onChange={(e) => onChange({ height: Number(e.target.value) })}
            className="w-full bg-[var(--qc-bg-input)] text-[var(--qc-text-primary)] text-xs rounded-lg px-2 py-1.5 border border-[var(--qc-border)]" />
        </div>
      </div>

      <div>
        <label className="text-xs text-[var(--qc-text-muted)] block mb-1">背景色</label>
        <div className="flex gap-2 items-center">
          <input type="color" value={canvas.backgroundColor} onChange={(e) => onChange({ backgroundColor: e.target.value })}
            className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent" />
          <input type="text" value={canvas.backgroundColor} onChange={(e) => onChange({ backgroundColor: e.target.value })}
            className="flex-1 bg-[var(--qc-bg-input)] text-[var(--qc-text-primary)] text-xs rounded-lg px-2 py-1.5 border border-[var(--qc-border)]" />
        </div>
      </div>

      <div>
        <label className="text-xs text-[var(--qc-text-muted)] block mb-1">网格密度</label>
        <div className="flex gap-1">
          {[8, 16, 32, 64].map((size) => (
            <button key={size} onClick={() => onChange({ gridSize: size })}
              className={`flex-1 py-1 text-xs rounded-lg transition-colors cursor-pointer ${
                canvas.gridSize === size ? 'bg-[var(--qc-accent-bg)] text-[var(--qc-accent)]' : 'bg-[var(--qc-bg-input)] text-[var(--qc-text-muted)] hover:bg-[var(--qc-bg-hover)]'
              }`}>{size}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
