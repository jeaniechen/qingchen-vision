import { useEditorStore } from '../../stores/editorStore';
import { FONT_FAMILIES, FONT_SIZES } from '../../config/presets';
import type { DesignElement } from '../../types/element';

interface Props {
  element: DesignElement;
  onChange: (props: Partial<DesignElement>) => void;
}

export default function ElementProperties({ element, onChange }: Props) {
  const removeElement = useEditorStore((s) => s.removeElement);

  return (
    <div className="space-y-3">
      <h4 className="text-xs text-[var(--qc-text-muted)] font-medium uppercase">元素属性</h4>

      <Field label="名称">
        <input type="text" value={element.name} onChange={(e) => onChange({ name: e.target.value })}
          className="input" />
      </Field>

      <div className="flex gap-2">
        <Field label="X" className="flex-1">
          <input type="number" value={Math.round(element.x)} onChange={(e) => onChange({ x: Number(e.target.value) })}
            className="input" />
        </Field>
        <Field label="Y" className="flex-1">
          <input type="number" value={Math.round(element.y)} onChange={(e) => onChange({ y: Number(e.target.value) })}
            className="input" />
        </Field>
      </div>

      <div className="flex gap-2">
        <Field label="宽" className="flex-1">
          <input type="number" value={Math.round(element.width)} onChange={(e) => onChange({ width: Number(e.target.value) })}
            className="input" />
        </Field>
        <Field label="高" className="flex-1">
          <input type="number" value={Math.round(element.height)} onChange={(e) => onChange({ height: Number(e.target.value) })}
            className="input" />
        </Field>
      </div>

      <SliderField label="旋转" value={element.rotation} min={0} max={360} onChange={(v) => onChange({ rotation: v })} unit="°" />
      <SliderField label="不透明度" value={element.opacity} min={0} max={1} step={0.05} onChange={(v) => onChange({ opacity: v })} unit="%" display={(v) => Math.round(v * 100)} />

      {element.type === 'text' && element.text && <TextProperties text={element.text} onChange={(t) => onChange({ text: { ...element.text!, ...t } })} />}
      {(element.type === 'rect' || element.type === 'circle' || element.type === 'line') && element.shape && (
        <ShapeProperties shape={element.shape} onChange={(s) => onChange({ shape: { ...element.shape!, ...s } })} />
      )}

      <div className="pt-3 border-t border-[var(--qc-border)]">
        <button onClick={() => removeElement(element.id)}
          className="w-full py-1.5 text-xs text-[var(--qc-accent)] hover:bg-[var(--qc-accent-bg)] rounded-lg transition-colors cursor-pointer">
          删除元素
        </button>
      </div>
    </div>
  );
}

// Sub-components
function Field({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="text-xs text-[var(--qc-text-muted)] block mb-1">{label}</label>
      {children}
    </div>
  );
}

function SliderField({ label, value, min, max, step = 1, onChange, unit = '', display }: {
  label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; unit?: string; display?: (v: number) => number;
}) {
  return (
    <div>
      <label className="text-xs text-[var(--qc-text-muted)] block mb-1">{label}</label>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))} className="w-full" />
      <span className="text-xs text-[var(--qc-text-muted)]">
        {display ? display(value) : Math.round(value)}{unit}
      </span>
    </div>
  );
}

function TextProperties({ text, onChange }: { text: NonNullable<DesignElement['text']>; onChange: (t: Partial<NonNullable<DesignElement['text']>>) => void }) {
  return (
    <div className="pt-3 border-t border-[var(--qc-border)] space-y-3">
      <h4 className="text-xs text-[var(--qc-text-muted)] font-medium uppercase">文字</h4>

      <Field label="内容">
        <textarea value={text.content} onChange={(e) => onChange({ content: e.target.value })}
          rows={2} className="input resize-none" />
      </Field>

      <Field label="字体">
        <select value={text.fontFamily} onChange={(e) => onChange({ fontFamily: e.target.value })}
          className="input cursor-pointer">
          {FONT_FAMILIES.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
      </Field>

      <div className="flex gap-2">
        <Field label="字号" className="flex-1">
          <select value={text.fontSize} onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
            className="input cursor-pointer">
            {FONT_SIZES.map((s) => <option key={s} value={s}>{s}px</option>)}
          </select>
        </Field>
        <Field label="颜色">
          <input type="color" value={text.color} onChange={(e) => onChange({ color: e.target.value })}
            className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent" />
        </Field>
      </div>

      <div className="flex gap-2">
        <Field label="行高">
          <input type="number" step={0.1} min={1} max={3} value={text.lineHeight}
            onChange={(e) => onChange({ lineHeight: Number(e.target.value) })}
            className="input w-16" />
        </Field>
        <Field label="对齐">
          <div className="flex gap-0.5">
            {(['left', 'center', 'right'] as const).map((a) => (
              <button key={a} onClick={() => onChange({ align: a })}
                className={`w-6 h-6 rounded text-xs cursor-pointer ${
                  text.align === a ? 'bg-[var(--qc-accent-bg)] text-[var(--qc-accent)]' : 'bg-[var(--qc-bg-input)] text-[var(--qc-text-muted)] hover:bg-[var(--qc-bg-hover)]'
                }`}>
                {{ left: '≡', center: '≡', right: '≡' }[a]}
              </button>
            ))}
          </div>
        </Field>
      </div>
    </div>
  );
}

function ShapeProperties({ shape, onChange }: { shape: NonNullable<DesignElement['shape']>; onChange: (s: Partial<NonNullable<DesignElement['shape']>>) => void }) {
  return (
    <div className="pt-3 border-t border-[var(--qc-border)] space-y-3">
      <h4 className="text-xs text-[var(--qc-text-muted)] font-medium uppercase">形状</h4>

      <Field label="填充">
        <div className="flex gap-2 items-center">
          <input type="color" value={shape.fill === 'transparent' ? '#000000' : shape.fill}
            onChange={(e) => onChange({ fill: e.target.value })}
            className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent" />
          <input type="text" value={shape.fill} onChange={(e) => onChange({ fill: e.target.value })}
            className="input flex-1" />
        </div>
      </Field>

      <Field label="描边">
        <div className="flex gap-2 items-center">
          <input type="color" value={shape.stroke} onChange={(e) => onChange({ stroke: e.target.value })}
            className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent" />
          <input type="number" value={shape.strokeWidth} min={0}
            onChange={(e) => onChange({ strokeWidth: Number(e.target.value) })}
            className="input w-16" />
          <span className="text-xs text-[var(--qc-text-muted)]">px</span>
        </div>
      </Field>
    </div>
  );
}
